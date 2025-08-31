/**
 * Theme system types
 * @author VB Entreprise
 */

export type ThemeMode = 'light' | 'dark' | 'system';

export interface Theme {
  id: string;
  name: string;
  mode: ThemeMode;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
    border: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
}

export interface ThemeSettings {
  mode: ThemeMode;
  currentTheme: string;
  customThemes: Theme[];
  autoDetectSystem: boolean;
}

export interface ThemeContextType {
  currentTheme: Theme;
  themeMode: ThemeMode;
  isDarkMode: boolean;
  availableThemes: Theme[];
  setThemeMode: (mode: ThemeMode) => void;
  setCustomTheme: (theme: Theme) => void;
  resetToDefault: () => void;
} 