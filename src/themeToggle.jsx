import React from 'react';
import { useTheme } from './themeContext.jsx';

/**
 * Theme Toggle Component using React hooks
 */
export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      title="Toggle between light and dark theme"
    >
      {theme === 'light' ? 'Dark' : 'Light'}
    </button>
  );
};