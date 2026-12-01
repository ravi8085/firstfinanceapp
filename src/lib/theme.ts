export type ChanakyaTheme = 'light' | 'dark';

const THEME_KEY = 'chanakya-theme';

export function getChanakyaTheme(): ChanakyaTheme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return document.documentElement.dataset.chanakyaTheme === 'dark' ? 'dark' : 'light';
  }
}

export function setChanakyaTheme(theme: ChanakyaTheme) {
  document.documentElement.dataset.chanakyaTheme = theme;
  try { window.localStorage.setItem(THEME_KEY, theme); } catch { /* Theme still applies for this session. */ }
}
