import { config } from './config.js';
import { load, save } from './storage.js';

const KEY = 'language';
const SUPPORTED = ['es', 'en'];

/** El que eligió el visitante, luego el de config.js, luego el del navegador y, si no, español. */
export function initialLanguage() {
  const candidates = [load(KEY), config.language, navigator.language?.slice(0, 2)];
  return candidates.find((language) => SUPPORTED.includes(language)) ?? 'es';
}

export function otherLanguage(language) {
  return language === 'es' ? 'en' : 'es';
}

export function saveLanguage(language) {
  save(KEY, language);
}

/** Escribe los textos fijos en los elementos marcados con data-i18n. */
export function applyTexts(language, dictionary) {
  document.documentElement.lang = language;
  document.title = dictionary.pageTitle;
  document.querySelector('meta[name="description"]').content = dictionary.pageDescription;
  for (const node of document.querySelectorAll('[data-i18n]')) {
    node.textContent = dictionary[node.dataset.i18n];
  }
  for (const node of document.querySelectorAll('[data-i18n-label]')) {
    node.setAttribute('aria-label', dictionary[node.dataset.i18nLabel]);
  }
}
