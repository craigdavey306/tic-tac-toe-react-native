import { useEffect, useState, useCallback } from 'react';
import { Move, Player } from '../models';
import {
  NUM_MOVES,
  COMPUTER_DELAY_MS,
  PLAYER_INDICATOR,
  WIN_PATTERNS,
} from '../constants';

type GameMove = Move | undefined;

interface GameEndingState {
  isDraw: boolean;
  winner?: Player;
}

/**
 * Closure for filtering a player's move.
 * @param player Player who's moves will be filtered
 * @returns Returns a closure that will filter moves matching the player
 */
const filterPlayerMove =
  (player: Player) =>
  (move: GameMove): boolean =>
    move?.player === player;

/**
 * Filters moves by the human player.
 */
const isHumanMove = filterPlayerMove(Player.Human);

/**
 * Filters moves by the computer player.
 */
const isComputerMove = filterPlayerMove(Player.Computer);

export const useGameViewModel = () => {
  const [moves, setMoves] = useState<GameMove[]>(
    new Array(NUM_MOVES).fill(undefined),
  );
  const [isGameBoardDisabled, setIsGameBoardDisabled] =
    useState<boolean>(false);
  const [currentPlayer, setCurrentPlayer] = useState<Player>(Player.Human);
  const [gameEndState, setGameEndState] = useState<GameEndingState>({
    isDraw: false,
  });

  /**
   * Check if the current square is already occupied.
   */
  const isSquareOccupied = useCallback(
    (forIndex: number): Move | undefined => {
      return moves[forIndex];
    },
    [moves],
  );

  /**
   * Performs the player's move to a specific, available square.
   * @param position Square's position on the board
   * @param player Player making the move
   */
  const handleMove = useCallback(
    (position: number, player: Player): void => {
      const indicator = PLAYER_INDICATOR[player] as Move['indicator'];

      moves[position] = {
        player,
        indicator,
        boardIdx: position,
      };

      setMoves([...moves]);
    },
    [moves],
  );

  /**
   * Checks to see if the player won.
   * @param player
   * @returns Returns true if the player won, or false otherwise.
   */
  const checkForWin = useCallback(
    (player: Player): boolean => {
      for (const pattern of WIN_PATTERNS) {
        if (pattern.every((idx) => moves[idx]?.player === player)) {
          return true;
        }
      }

      return false;
    },
    [moves],
  );

  /**
   * Checks to see if the game ended in a draw.
   * @returns
   */
  const checkForDraw = useCallback((): boolean => {
    const occupiedSquares = moves.filter((move) => move !== undefined);
    return occupiedSquares.length === moves.length;
  }, [moves]);

  /**
   * Determines the computer's best move.
   * @returns The position of an available square to either win, block or play a random value.
   */
  const determineComputerMovePosition = useCallback((): number => {
    const computerMoves = moves.filter(isComputerMove);
    const computerPositions = new Set(
      computerMoves.map((move) => move!.boardIdx),
    );

    for (const patterns of WIN_PATTERNS) {
      const squares = patterns.filter((pos) => !computerPositions.has(pos));
      if (squares.length === 1 && !isSquareOccupied(squares[0])) {
        return squares[0];
      }
    }

    // if AI can't win, block
    const humanMoves = moves.filter(isHumanMove);
    const humanPositions = new Set(humanMoves.map((move) => move!.boardIdx));

    for (const patterns of WIN_PATTERNS) {
      const squares = patterns.filter((pos) => !humanPositions.has(pos));
      if (squares.length === 1 && !isSquareOccupied(squares[0])) {
        return squares[0];
      }
    }

    // if AI can't block, then take the middle square
    const centerSquare = 4;
    if (!isSquareOccupied(centerSquare)) return centerSquare;

    // if AI can't take the middle square, then take a random, available square
    let movePosition = Math.floor(Math.random() * moves.length);
    while (isSquareOccupied(movePosition)) {
      movePosition = Math.floor(Math.random() * moves.length);
    }

    return movePosition;
  }, [isSquareOccupied, moves]);

  /**
   * Processes a move for the current player.
   * @param position
   * @param player
   */
  const processPlayerMove = (position: number, player = Player.Human): void => {
    if (isSquareOccupied(position) || isGameBoardDisabled) {
      return;
    }

    if (gameEndState.isDraw || gameEndState.winner) {
      return;
    }

    // handle move
    handleMove(position, player);
    const nextPlayer = player === Player.Human ? Player.Computer : Player.Human;
    setCurrentPlayer(nextPlayer);

    // check win or draw
    if (checkForWin(Player.Human)) {
      setGameEndState((prev) => {
        return { ...prev, winner: Player.Human };
      });

      return;
    }

    if (checkForDraw()) {
      setGameEndState((prev) => {
        return { ...prev, isDraw: true };
      });

      return;
    }

    setIsGameBoardDisabled(true);
  };

  useEffect(() => {
    if (currentPlayer !== Player.Computer) {
      return;
    }

    if (gameEndState.isDraw || gameEndState.winner) {
      return;
    }

    const handleComputerMove = () => {
      const movePosition = determineComputerMovePosition();
      handleMove(movePosition, Player.Computer);
      setCurrentPlayer(Player.Human);

      // check win or draw
      if (checkForWin(Player.Computer)) {
        setGameEndState((prev) => {
          return { ...prev, winner: Player.Computer };
        });
        return;
      }

      if (checkForDraw()) {
        setGameEndState((prev) => {
          return { ...prev, isDraw: true };
        });
        return;
      }

      setIsGameBoardDisabled(false);
    };

    const timerId = setTimeout(() => {
      handleComputerMove();
    }, COMPUTER_DELAY_MS);

    return () => {
      clearTimeout(timerId);
    };
  }, [
    currentPlayer,
    checkForDraw,
    checkForWin,
    handleMove,
    determineComputerMovePosition,
    gameEndState.isDraw,
    gameEndState.winner,
  ]);

  const isGameDisabled = (): boolean => isGameBoardDisabled;

  const getSquares = () => moves;

  const getCurrentPlayer = (): Player => {
    return currentPlayer;
  };

  const getGameEndState = (): GameEndingState => {
    return gameEndState;
  };

  const reset = (): void => {
    setMoves(new Array(NUM_MOVES).fill(undefined));
    setIsGameBoardDisabled(false);
    setCurrentPlayer(Player.Human);
    setGameEndState({ isDraw: false });
  };

  return {
    getCurrentPlayer,
    getGameEndState,
    getSquares,
    isGameDisabled,
    processPlayerMove,
    reset,
  };
};
