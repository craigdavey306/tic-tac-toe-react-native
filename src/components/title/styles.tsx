import { StyleSheet } from 'react-native';
import { Padding, Typography } from '../../core/tokens';

export const styles = StyleSheet.create({
  container: {
    alignContent: 'center',
    justifyContent: 'center',
    paddingTop: Padding.large,
    paddingBottom: Padding.large,
  },
  text: {
    ...Typography.labelLarge,
    lineHeight: 75,
    fontSize: 50,
    textAlign: 'center',
  },
});
