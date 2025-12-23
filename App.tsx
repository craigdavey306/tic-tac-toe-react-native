/**
 * Tic-Tac-Toe Application
 */

import { StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { ThemeProvider, useTheme } from './src/core/theme';
import { GameBoardScreen } from './src/views/screens';
import { useGameViewModel } from './src/view-models';
import React from 'react';

function App() {
  const { theme } = useTheme();
  const isDarkMode = theme.dark;

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <ThemeProvider>
        <AppContentView />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppContentView(): React.JSX.Element {
  const safeAreaInsets = useSafeAreaInsets();
  const viewModel = useGameViewModel();

  return (
    <View style={styles.container}>
      <GameBoardScreen viewModel={viewModel} safeAreaInsets={safeAreaInsets} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
