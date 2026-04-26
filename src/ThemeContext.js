import { createContext, useContext, useState, useEffect } from 'react';
import { darkTheme, lightTheme } from './theme';
import { saveData, loadData } from './storage';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);
  const colors = isDark ? darkTheme : lightTheme;

  useEffect(() => {
    loadData('isDark').then(saved => {
      if (saved !== null) setIsDark(saved);
    });
  }, []);

  const toggleTheme = async () => {
    const next = !isDark;
    setIsDark(next);
    await saveData('isDark', next);
  };

  return (
    <ThemeContext.Provider value={{ colors, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);