import { StyleSheet } from 'react-native';
import { Typography } from '../../core/tokens';

export const styles = StyleSheet.create({
  container: {
    width: 115,
    height: 115,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  text: {
    ...Typography.displayLarge,
    textAlign: 'center',
  },
  noBorderLeft: {
    borderLeftWidth: 0,
  },
  noBorderRight: {
    borderRightWidth: 0,
  },
  noBorderTop: {
    borderTopWidth: 0,
  },
  noBorderBottom: {
    borderBottomWidth: 0,
  },
});
