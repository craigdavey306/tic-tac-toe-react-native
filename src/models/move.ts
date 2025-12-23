import { Player } from './player';

export interface Move {
  player: Player;
  boardIdx: number;
  indicator: 'X' | 'O';
}
