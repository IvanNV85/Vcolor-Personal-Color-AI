import { useState, useEffect, useCallback } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

const THEME_KEY = 'vibeColor_homepageTheme';
const THEME_EVENT = 'vcolor-homepage-theme';
const VALID_THEMES = ['default', 'christmas', 'tet'];

function normalizeTheme(value) {
  return VALID_THEMES.includes(value) ? value : 'default';
}

function applyDocumentTheme(theme) {
  if (typeof document === 'undefined') return;
  if (theme === 'default') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

export function useHomepageTheme() {
  const [theme, setTheme] = useState(() => {
    const initial = normalizeTheme(readStorage(THEME_KEY, 'default'));
    applyDocumentTheme(initial);
    return initial;
  });

  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleSync = (e) => {
      if (e.detail) setTheme(normalizeTheme(e.detail));
    };
    window.addEventListener(THEME_EVENT, handleSync);
    return () => window.removeEventListener(THEME_EVENT, handleSync);
  }, []);

  const setThemeMode = useCallback((nextTheme) => {
    const next = normalizeTheme(nextTheme);
    writeStorage(THEME_KEY, next);
    applyDocumentTheme(next);
    setTheme(next);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = normalizeTheme(readStorage(THEME_KEY, 'default'));
    const nextIdx = (VALID_THEMES.indexOf(current) + 1) % VALID_THEMES.length;
    setThemeMode(VALID_THEMES[nextIdx]);
  }, [setThemeMode]);

  return {
    theme,
    isChristmas: theme === 'christmas',
    isTet: theme === 'tet',
    setThemeMode,
    toggleTheme,
  };
}
