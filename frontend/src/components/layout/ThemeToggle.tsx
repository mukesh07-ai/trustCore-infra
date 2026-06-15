"use client";

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-[6px] border border-border-default/30 bg-transparent flex items-center justify-center opacity-50">
        <Sun className="w-4 h-4 text-text-muted" />
      </div>
    );
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="w-9 h-9 rounded-[6px] border border-border-default hover:border-gold dark:border-border-default/50 hover:bg-parchment dark:hover:bg-navy-surface text-text-secondary dark:text-text-secondary hover:text-navy dark:hover:text-warm transition-all duration-300 flex items-center justify-center cursor-pointer"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-gold animate-fade-in" />
      ) : (
        <Moon className="w-4 h-4 text-navy animate-fade-in" />
      )}
    </button>
  );
};
