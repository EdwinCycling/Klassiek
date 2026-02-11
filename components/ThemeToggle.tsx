import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full transition-all duration-300 bg-cream-200 dark:bg-charcoal-800 text-charcoal-800 dark:text-gold-400 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold-400"
      aria-label="Wissel thema"
    >
      {theme === 'light' ? (
        <Moon size={20} className="stroke-2" />
      ) : (
        <Sun size={20} className="stroke-2" />
      )}
    </button>
  );
};