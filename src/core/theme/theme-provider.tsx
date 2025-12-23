import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useCallback,
} from 'react';
import { useColorScheme } from 'react-native';
import { Theme, DarkTheme, LightTheme } from './theme';

export interface ThemeContextInterface {
  theme: Theme;
}

export const ThemeContext = createContext<ThemeContextInterface>({
  theme: LightTheme,
});

export const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {}

export const ThemeProvider = ({
  children,
}: React.PropsWithChildren<ThemeProviderProps>) => {
  const colorScheme = useColorScheme();

  const getColorTheme = useCallback((): ThemeContextInterface => {
    return {
      theme: colorScheme === 'dark' ? DarkTheme : LightTheme,
    };
  }, [colorScheme]);

  const [colorTheme, setColorTheme] = useState<ThemeContextInterface>(
    getColorTheme(),
  );

  useEffect(() => {
    setColorTheme(getColorTheme());
  }, [colorScheme, getColorTheme]);

  return (
    <ThemeContext.Provider value={{ ...colorTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
