import React, { createContext, useContext, useEffect, useState } from 'react';

type Season = 'autumn' | 'winter';

interface ThemeContextType {
  season: Season;
  toggleSeason: () => void;
  reducedMotion: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [season, setSeason] = useState<Season>(() => {
    const saved = localStorage.getItem('seasonal-theme');
    if (saved === 'autumn' || saved === 'winter') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'winter' : 'autumn';
  });

  const [reducedMotion, setReducedMotion] = useState(() => 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', season);
    localStorage.setItem('seasonal-theme', season);
  }, [season]);

  const toggleSeason = () => {
    setSeason((prev) => (prev === 'autumn' ? 'winter' : 'autumn'));
  };

  return (
    <ThemeContext.Provider value={{ season, toggleSeason, reducedMotion }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
