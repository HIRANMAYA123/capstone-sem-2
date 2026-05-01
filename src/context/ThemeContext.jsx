import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the ThemeContext
const ThemeContext = createContext();

/**
 * ThemeProvider — wraps the app and provides isDark state + toggle function.
 * Persists the user's preference in localStorage under the key 'expense-theme'.
 */
export function ThemeProvider({ children }) {
  // Initialize dark mode from localStorage, default to false (light mode)
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('expense-theme');
    return stored ? JSON.parse(stored) : false;
  });

  // Persist theme changes to localStorage whenever isDark changes
  useEffect(() => {
    localStorage.setItem('expense-theme', JSON.stringify(isDark));
  }, [isDark]);

  // Toggle between dark and light mode
  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for consuming theme context
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
