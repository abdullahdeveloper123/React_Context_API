import React from 'react';
import { useTheme } from './themeContext.jsx';

/**
 * Demo component showing how to use the theme context
 */
export const ThemeDemo = () => {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <div className="theme-demo">
      <h3>Theme Context Demo</h3>
      <p>Current theme: <strong>{theme}</strong></p>
      
      <div className="demo-buttons">
        <button onClick={() => setTheme('light')}>
          Set Light
        </button>
        <button onClick={() => setTheme('dark')}>
          Set Dark
        </button>
        <button onClick={toggleTheme}>
          Toggle Theme
        </button>
      </div>
      
      <div className={`theme-aware-box ${theme}`}>
        This box changes appearance based on the current theme
      </div>
    </div>
  );
};

// Example of a component that uses theme context
export const ThemedComponent = ({ children }) => {
  const { theme } = useTheme();
  
  return (
    <div className={`themed-component ${theme}-theme`}>
      <p>This component is aware of the current theme: {theme}</p>
      {children}
    </div>
  );
};