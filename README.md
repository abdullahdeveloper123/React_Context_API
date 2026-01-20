# Theme Context with React useContext Hook

This project demonstrates how to implement a theme context with persistent toggle functionality using React's `useContext` hook.

## Features

✅ **React useContext Hook** - Proper React context implementation  
✅ **Persistent Storage** - Theme preference saved to localStorage  
✅ **System Theme Detection** - Respects user's OS preference initially  
✅ **Smooth Transitions** - CSS transitions between themes  
✅ **TypeScript Ready** - Easy to convert to TypeScript  

## Usage

### 1. Wrap your app with ThemeProvider

```jsx
import { ThemeProvider } from './themeContext.jsx';

function App() {
  return (
    <ThemeProvider>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

### 2. Use the useTheme hook in components

```jsx
import { useTheme } from './themeContext.jsx';

function MyComponent() {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme('dark')}>Dark</button>
    </div>
  );
}
```

### 3. Theme-aware styling

The theme is applied to the document root with CSS custom properties:

```css
:root {
  --bg-color: #ffffff;
  --text-color: #213547;
}

:root.dark {
  --bg-color: #242424;
  --text-color: rgba(255, 255, 255, 0.87);
}
```

## API

### useTheme Hook

Returns an object with:

- `theme`: Current theme ('light' | 'dark')
- `setTheme(theme)`: Set specific theme
- `toggleTheme()`: Toggle between light and dark

### ThemeProvider

Provides theme context to child components. Handles:

- Initial theme detection (localStorage → system preference)
- Theme persistence to localStorage
- System theme change detection
- Document class/attribute updates

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:5174 to see the demo.