import { config } from './config.js';
import { projects } from './data/projects.js';
import { skills, studies } from './data/profile.js';
import { texts } from './data/texts.js';
import { renderColumns } from './columns.js';
import { applyTexts, initialLanguage, otherLanguage, saveLanguage } from './language.js';
import { createStreet } from './street.js';
import { currentTheme, onThemeChange, restoreTheme, toggleTheme } from './theme.js';

const byId = (id) => document.getElementById(id);
const languageButton = byId('lang-toggle');
const themeButton = byId('theme-toggle');

const street = createStreet({
  view: byId('street-view'),
  scene: byId('street-scene'),
  list: byId('shops'),
  card: byId('project'),
  projects,
});
let language = initialLanguage();

function renderThemeButton() {
  const { themeToDark, themeToLight, themeHint } = texts[language];
  themeButton.textContent = currentTheme() === 'dark' ? themeToLight : themeToDark;
  themeButton.setAttribute('aria-label', `${themeHint} ${themeButton.textContent.toLowerCase()}`);
}

function renderPortrait() {
  const portrait = byId('portrait');
  portrait.hidden = !config.photo;
  if (config.photo) portrait.src = config.photo;
}

function renderCvLinks() {
  for (const link of document.querySelectorAll('[data-cv]')) link.href = config.cv[language];
}

function render() {
  applyTexts(language, texts[language]);
  languageButton.lang = otherLanguage(language);
  street.render(language);
  renderColumns(byId('skills'), skills, language);
  renderColumns(byId('studies'), studies, language);
  renderCvLinks();
  renderThemeButton();
}

languageButton.addEventListener('click', () => {
  language = otherLanguage(language);
  saveLanguage(language);
  render();
});
themeButton.addEventListener('click', toggleTheme);
onThemeChange(renderThemeButton);

document.documentElement.dataset.palette = config.palette;
restoreTheme();
renderPortrait();
render();
