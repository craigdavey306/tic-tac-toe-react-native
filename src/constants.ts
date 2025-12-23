import { Player } from './models';

export const NUM_MOVES = 9;
export const COMPUTER_DELAY_MS = 500;

export const PLAYER_INDICATOR = {
  [Player.Human]: 'X',
  [Player.Computer]: 'O',
};

export const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
