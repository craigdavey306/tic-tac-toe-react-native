import { Button, StyleSheet, Text, View, ScrollView } from 'react-native';
import { CurrentPlayer, GameSquare, Title } from '../../components';
import { useGameViewModel } from '../../view-models';
import { useTheme } from '../../core/theme';
import { Player } from '../../models';
import { PLAYER_INDICATOR } from '../../constants';
import { Typography } from '../../core/tokens';

interface BoardRowInfo {
  start: number;
  end: number;
}

interface GameBoardScreenProps {
  safeAreaInsets: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  viewModel: ReturnType<typeof useGameViewModel>;
}

const rows: BoardRowInfo[] = [
  { start: 0, end: 3 },
  { start: 3, end: 6 },
  { start: 6, end: 9 },
];

const GameBoardScreen = ({
  safeAreaInsets,
  viewModel,
}: GameBoardScreenProps): React.JSX.Element => {
  const { theme } = useTheme();
  const { isDraw, winner } = viewModel.getGameEndState();

  const handleOnPress = (id: number): void => {
    viewModel.processPlayerMove(id);
  };

  const handleGameReset = () => viewModel.reset();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top,
          paddingBottom: safeAreaInsets.bottom,
          paddingLeft: safeAreaInsets.left,
          paddingRight: safeAreaInsets.right,
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <ScrollView>
        <View style={styles.boardContainer}>
          <Title title="Tic-Tac-Toe" />
          {rows.map(({ start, end }) => {
            return (
              <View style={styles.boardRow} key={`${start}:${end}`}>
                {viewModel
                  .getSquares()
                  .slice(start, end)
                  .map((move, idx) => {
                    return (
                      <GameSquare
                        key={`${idx}:${start}`}
                        id={idx + start}
                        move={move}
                        onPress={handleOnPress}
                        disabled={viewModel.isGameDisabled()}
                        testID={`square-${idx}:${start}`}
                      />
                    );
                  })}
              </View>
            );
          })}
          {isDraw || winner ? null : (
            <CurrentPlayer player={viewModel.getCurrentPlayer()} />
          )}
          {isDraw ? (
            <GameEndsInDraw />
          ) : winner ? (
            <GameWinner winner={winner} />
          ) : null}
          {isDraw || winner ? (
            <View>
              <Button
                title="Play Again"
                onPress={handleGameReset}
                color={theme.colors.action}
              />
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
};

function GameEndsInDraw(): React.JSX.Element {
  const { theme } = useTheme();

  return (
    <View style={styles.gameOverContainer}>
      <Text style={[styles.gameDrawText, { color: theme.colors.text }]}>
        No winners this time.
      </Text>
    </View>
  );
}

function GameWinner({ winner }: { winner: Player }): React.JSX.Element {
  const { theme } = useTheme();

  return (
    <View style={styles.gameOverContainer}>
      <Text
        style={[
          styles.gameWonText,
          {
            color:
              winner === Player.Human
                ? theme.colors.primary
                : theme.colors.secondary,
          },
        ]}
      >{`${PLAYER_INDICATOR[winner]} won!`}</Text>
    </View>
  );
}

GameBoardScreen.displayName = 'Game Board Screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  boardContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  boardRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gameOverContainer: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  gameDrawText: {
    ...Typography.labelLarge,
  },
  gameWonText: {
    ...Typography.displaySmall,
  },
});

export default GameBoardScreen;
