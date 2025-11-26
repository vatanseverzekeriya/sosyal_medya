import React, { createContext, useContext } from 'react';

export const palette = {
  background: '#050505',
  surface: '#0c0c0c',
  surfaceMuted: '#121212',
  border: '#1e1e1e',
  accent: '#6d8cff',
  accentMuted: '#4d63ff',
  textPrimary: '#f5f5f5',
  textSecondary: '#a0a0a0',
  success: '#8dd36f',
  danger: '#ff6b6b',
};

export const typography = {
  fontFamily: {
    primary: 'Times New Roman',
    androidFallback: 'serif',
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 32,
    xxl: 40,
  },
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
};

export const theme = {
  palette,
  typography,
  spacing,
};

const ThemeContext = createContext(theme);

export const ThemeProvider = ({ children, value }) => (
  <ThemeContext.Provider value={value || theme}>{children}</ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);

export default theme;
