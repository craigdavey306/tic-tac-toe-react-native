import React from 'react';
import { View, Text, type TextProps } from 'react-native';
import { styles } from './styles';
import { useTheme } from '../../core/theme';

interface TitleProps {
  title: string;
  testID?: TextProps['testID'];
}

const Title = ({ title, testID }: TitleProps): React.JSX.Element => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Text
        style={[styles.text, { color: theme.colors.label }]}
        testID={testID}
      >
        {title}
      </Text>
    </View>
  );
};

Title.displayName = 'Title Component';

export default Title;
