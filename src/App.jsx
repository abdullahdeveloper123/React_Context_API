import React from 'react';
import { ThemeProvider } from './themeContext.jsx';
import { ThemeToggle } from './themeToggle.jsx';
import './style.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <h1>Theme Toggle Demo</h1>
        <p>Click the button below to toggle between light and dark themes</p>
        <div id="theme-toggle-container">
          <ThemeToggle />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;