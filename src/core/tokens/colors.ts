import { Palette, black, white } from './palette';

const { Blue, Disabled, Red, Teal, Neutral } = Palette;

export interface Colors {
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  action: string;
  onAction: string;
  disabled: string;
  background: string;
  border: string;
  text: string;
  label: string;
}

export const LightColors: Colors = {
  primary: Red.grade500,
  onPrimary: white,
  secondary: Teal.grade500,
  onSecondary: white,
  action: Blue.grade500,
  onAction: white,
  disabled: Disabled.light,
  background: white,
  border: black,
  text: black,
  label: Neutral.grade500,
};

export const DarkColors: Colors = {
  primary: Red.grade300,
  onPrimary: white,
  secondary: Teal.grade300,
  onSecondary: white,
  action: Blue.grade300,
  onAction: white,
  disabled: Disabled.dark,
  background: black,
  border: white,
  text: white,
  label: Neutral.grade300,
};
