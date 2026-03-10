import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useEffect } from 'react';
import './ThemeToggle.css';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useThemeStore();

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDark]);

  return (
    <button className="theme-toggle" onClick={toggleTheme} title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};