import { useState, useEffect, useCallback } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

const THEME_KEY = 'vibeColor_homepageTheme';
const THEME_EVENT = 'vcolor-homepage-theme';

function applyDocumentTheme(theme) {
  if (typeof document === 'undefined') return;
  if (theme === 'christmas') {
    document.documentElement.setAttribute('data-theme', 'christmas');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

export function useHomepageTheme() {
  const [theme, setTheme] = useState(() => {
    const initial = readStorage(THEME_KEY, 'default');
    applyDocumentTheme(initial);
    return initial;
  });

  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleSync = (e) => {
      if (e.detail) setTheme(e.detail);
    };
    window.addEventListener(THEME_EVENT, handleSync);
    return () => window.removeEventListener(THEME_EVENT, handleSync);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readStorage(THEME_KEY, 'default');
    const next = current === 'christmas' ? 'default' : 'christmas';
    writeStorage(THEME_KEY, next);
    applyDocumentTheme(next);
    setTheme(next);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  }, []);

  return {
    theme,
    isChristmas: theme === 'christmas',
    toggleTheme,
  };
}
