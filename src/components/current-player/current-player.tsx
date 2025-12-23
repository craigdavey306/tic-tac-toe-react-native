import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { useTheme } from '../../core/theme';
import { PLAYER_INDICATOR } from '../../constants';
import { Player } from '../../models';

interface CurrentPlayerProps {
  player: Player;
}

const CurrentPlayer = ({ player }: CurrentPlayerProps): React.JSX.Element => {
  const { theme } = useTheme();

  const playerIndicator = PLAYER_INDICATOR[player];

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { color: theme.colors.label }]}>
        Current Player:
      </Text>
      <Text
        style={[
          styles.text,
          player === Player.Human ? styles.indicatorX : styles.indicatorO,
          {
            color:
              player === Player.Human
                ? theme.colors.primary
                : theme.colors.secondary,
          },
        ]}
      >
        {playerIndicator}
      </Text>
    </View>
  );
};

export default CurrentPlayer;
