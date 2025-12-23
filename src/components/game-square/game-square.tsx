import React from 'react';
import { Text, Pressable, type PressableProps } from 'react-native';
import { styles } from './styles';
import { Move, Player } from '../../models';
import { useTheme } from '../../core/theme';

/**
 * Transforms a square identifier to an accessibility string.
 * Squares 0 - 3 are located in the first row, squares 3 - 4 are
 * located in the second (middle) row, while squares 6 - 9 are
 * located in the last row.
 * @param id Square identifier (0 - 9)
 * @returns Returns an accessibility string providing more context about the square.
 */
function transformIdToAccessibilityLabel(id: number): string {
  const row = id >= 6 ? 'Third Row' : id >= 3 ? 'Second Row' : 'First Row';
  const location = id % 3 === 0 ? 'Left' : id % 3 === 1 ? 'Center' : 'Right';

  return `${row}, ${location} Square`;
}

interface GameSquareProps {
  onPress: (id: number) => void;
  disabled?: PressableProps['disabled'];
  id: number;
  move?: Move;
  testID?: PressableProps['testID'];
  key: React.Key | undefined | null;
}

const GameSquare = ({
  disabled,
  onPress,
  testID,
  id,
  move,
}: GameSquareProps): React.JSX.Element => {
  const { theme } = useTheme();

  const handlePress = () => onPress(id);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityLabel={transformIdToAccessibilityLabel(id)}
      testID={testID}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          borderColor: theme.colors.border,
        },
        id < 3 && styles.noBorderTop,
        id % 3 === 0 && styles.noBorderLeft,
        id % 3 === 2 && styles.noBorderRight,
        id > 5 && styles.noBorderBottom,
      ]}
      key={id}
    >
      <Text
        style={[
          styles.text,
          {
            color:
              move?.player === Player.Human
                ? theme.colors.primary
                : theme.colors.secondary,
          },
        ]}
      >
        {move?.indicator || ''}
      </Text>
    </Pressable>
  );
};

GameSquare.displayName = 'GameSquare Component';

export default GameSquare;
