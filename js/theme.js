import { config } from './config.js';
import { load, save } from './storage.js';

const KEY = 'theme';
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');

export function currentTheme() {
  return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
}

export function restoreTheme() {
  const theme = [load(KEY), config.theme].find((value) => value === 'dark' || value === 'light');
  if (theme) root.dataset.theme = theme;
}

export function toggleTheme() {
  root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  save(KEY, root.dataset.theme);
}

/** Runs the callback when the theme changes, from the button or the system. */
export function onThemeChange(callback) {
  systemDark.addEventListener('change', callback);
  new MutationObserver(callback).observe(root, { attributeFilter: ['data-theme'] });
}
