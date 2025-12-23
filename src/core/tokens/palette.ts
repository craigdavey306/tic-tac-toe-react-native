/**
 * Colors selected using the online HTML Color Picker provided
 * by the University of Washington.
 *
 * url: https://a.atmos.washington.edu/~ovens/javascript/colorpicker.html
 *
 * Light and dark color theme modes were updated via Chat GPT.
 */

export const Palette = {
  Black: { grade100: '#110a09' },
  White: { grade100: '#f6f0ee' },

  // Based on your --text and --background variables
  Neutral: {
    grade50: '#f6f0ee', // --background-50
    grade100: '#eee0dd', // --background-100
    grade200: '#ddc2bb', // --background-200
    grade300: '#cca399', // --background-300
    grade400: '#bb8577', // --background-400
    grade500: '#aa6655', // --background-500
    grade600: '#885244', // --background-600
    grade700: '#663d33', // --background-700
    grade800: '#442922', // --background-800
    grade900: '#221411', // --background-900
    grade950: '#110a09', // --background-950
  },

  // Based on your --primary variables
  Red: {
    grade50: '#f8eeec',
    grade100: '#f2ddd9',
    grade200: '#e5bbb3',
    grade300: '#d89a8d',
    grade400: '#cb7867',
    grade500: '#be5641', // Primary Brand Color
    grade600: '#984534',
    grade700: '#723427',
    grade800: '#4c221a',
    grade900: '#26110d',
    grade950: '#130907',
  },

  // Based on your --secondary variables
  Teal: {
    grade50: '#eef7f7',
    grade100: '#dcefef',
    grade200: '#b9dfde',
    grade300: '#96cfce',
    grade400: '#73bfbd',
    grade500: '#50afad',
    grade600: '#408c8a',
    grade700: '#306968',
    grade800: '#204645',
    grade900: '#102323',
    grade950: '#081111',
  },

  // Based on your --accent variables
  Blue: {
    grade50: '#ebedf9',
    grade100: '#d7dbf4',
    grade200: '#afb7e9',
    grade300: '#8893dd',
    grade400: '#606fd2',
    grade500: '#384bc7',
    grade600: '#2d3c9f',
    grade700: '#222d77',
    grade800: '#161e50',
    grade900: '#0b0f28',
    grade950: '#060814',
  },

  // Derived to match the "Warm/Earthy" theme tone
  Green: {
    grade50: '#eff5ed',
    grade100: '#deebdb',
    grade200: '#bdd6b8',
    grade300: '#9cc295',
    grade400: '#7bae72',
    grade500: '#5a9a4f', // Success
    grade600: '#487b3f',
    grade700: '#365c2f',
    grade800: '#243e20',
    grade900: '#121f10',
  },

  Yellow: {
    grade50: '#f9f6e8',
    grade100: '#f3eed1',
    grade200: '#e8dda3',
    grade300: '#dccc75',
    grade400: '#d1bb47',
    grade500: '#c5aa19', // Warning
    grade600: '#9e8814',
    grade700: '#76660f',
    grade800: '#4f440a',
    grade900: '#272205',
  },

  Orange: {
    grade50: '#f9f1ec',
    grade100: '#f3e3d9',
    grade200: '#e7c7b3',
    grade300: '#dbab8d',
    grade400: '#cf8f67',
    grade500: '#c37341',
    grade600: '#9c5c34',
    grade700: '#754527',
    grade800: '#4e2e1a',
    grade900: '#27170d',
  },

  Disabled: {
    light: '#cca399', // Neutral 300
    dark: '#442922', // Neutral 800
  },

  Transparent: { grade100: '#00000000' },
};

export const black = Palette.Black.grade100;
export const transparent = Palette.Transparent.grade100;
export const white = Palette.White.grade100;
