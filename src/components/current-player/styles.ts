import { StyleSheet } from 'react-native';
import { Typography } from '../../core/tokens';

export const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  text: {
    ...Typography.displaySmall,
    textAlign: 'center',
  },
  indicatorX: {
    marginLeft: 10,
  },
  indicatorO: {
    marginLeft: 6,
  },
});
