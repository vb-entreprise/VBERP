/**
 * Theme context for managing application themes and dark mode
 * @author VB Entreprise
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Theme, ThemeMode, ThemeContextType } from '../types/theme';

const defaultLightTheme: Theme = {
  id: 'light',
  name: 'Light',
  mode: 'light',
  colors: {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    accent: '#F59E0B',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: {
      primary: '#111827',
      secondary: '#374151',
      muted: '#6B7280',
    },
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
};

const defaultDarkTheme: Theme = {
  id: 'dark',
  name: 'Dark',
  mode: 'dark',
  colors: {
    primary: '#60A5FA',
    secondary: '#A78BFA',
    accent: '#FBBF24',
    background: '#111827',
    surface: '#1F2937',
    text: {
      primary: '#F9FAFB',
      secondary: '#E5E7EB',
      muted: '#9CA3AF',
    },
    border: '#374151',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#60A5FA',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [customThemes, setCustomThemes] = useState<Theme[]>([]);
  const [systemDarkMode, setSystemDarkMode] = useState(false);

  const availableThemes = [defaultLightTheme, defaultDarkTheme, ...customThemes];

  // Determine if dark mode should be active
  const isDarkMode = themeMode === 'dark' || (themeMode === 'system' && systemDarkMode);
  const currentTheme = isDarkMode ? defaultDarkTheme : defaultLightTheme;

  // Listen to system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDarkMode(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setSystemDarkMode(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Load saved theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme_mode');
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      setThemeModeState(savedTheme as ThemeMode);
    }

    const savedCustomThemes = localStorage.getItem('custom_themes');
    if (savedCustomThemes) {
      try {
        setCustomThemes(JSON.parse(savedCustomThemes));
      } catch (error) {
        console.error('Error loading custom themes:', error);
      }
    }
  }, []);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Apply CSS custom properties
    Object.entries(currentTheme.colors).forEach(([key, value]) => {
      if (typeof value === 'string') {
        root.style.setProperty(`--color-${key}`, value);
      } else if (typeof value === 'object') {
        Object.entries(value).forEach(([subKey, subValue]) => {
          root.style.setProperty(`--color-${key}-${subKey}`, subValue);
        });
      }
    });

    // Add/remove dark class
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [currentTheme, isDarkMode]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    localStorage.setItem('theme_mode', mode);
  }, []);

  const setCustomTheme = useCallback((theme: Theme) => {
    const updatedThemes = [...customThemes.filter(t => t.id !== theme.id), theme];
    setCustomThemes(updatedThemes);
    localStorage.setItem('custom_themes', JSON.stringify(updatedThemes));
  }, [customThemes]);

  const resetToDefault = useCallback(() => {
    setThemeModeState('system');
    setCustomThemes([]);
    localStorage.removeItem('theme_mode');
    localStorage.removeItem('custom_themes');
  }, []);

  const value: ThemeContextType = {
    currentTheme,
    themeMode,
    isDarkMode,
    availableThemes,
    setThemeMode,
    setCustomTheme,
    resetToDefault,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 