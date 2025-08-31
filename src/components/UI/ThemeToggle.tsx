/**
 * Theme toggle component for switching between light/dark/system themes
 * @author VB Entreprise
 */
import React, { useState } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ThemeMode } from '../../types/theme';

export const ThemeToggle: React.FC = () => {
  const { themeMode, setThemeMode, isDarkMode } = useTheme();
  const [showMenu, setShowMenu] = useState(false);

  const themeOptions = [
    { mode: 'light' as ThemeMode, label: 'Light', icon: Sun },
    { mode: 'dark' as ThemeMode, label: 'Dark', icon: Moon },
    { mode: 'system' as ThemeMode, label: 'System', icon: Monitor },
  ];

  const getCurrentIcon = () => {
    switch (themeMode) {
      case 'light':
        return Sun;
      case 'dark':
        return Moon;
      case 'system':
        return Monitor;
      default:
        return Monitor;
    }
  };

  const CurrentIcon = getCurrentIcon();

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        title="Toggle theme"
      >
        <CurrentIcon size={20} className="text-gray-600 dark:text-gray-400" />
      </button>

      {showMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />
          
          {/* Menu */}
          <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
            <div className="p-2">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide px-3 py-2">
                Theme
              </div>
              {themeOptions.map(({ mode, label, icon: Icon }) => (
                <button
                  key={mode}
                  onClick={() => {
                    setThemeMode(mode);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  <div className="flex items-center">
                    <Icon size={16} className="mr-3" />
                    {label}
                  </div>
                  {themeMode === mode && (
                    <Check size={16} className="text-blue-600 dark:text-blue-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}; 