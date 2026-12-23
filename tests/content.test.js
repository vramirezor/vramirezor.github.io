import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { config } from '../js/config.js';
import { projects } from '../js/data/projects.js';
import { skills, studies } from '../js/data/profile.js';
import { texts } from '../js/data/texts.js';

const bothLanguages = (value) => Boolean(value?.es && value?.en);

test('static texts have the same keys in both languages', () => {
  assert.deepEqual(Object.keys(texts.es), Object.keys(texts.en));
});

test('every data-i18n in the HTML exists in the texts', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const [, key] of html.matchAll(/data-i18n(?:-label)?="(\w+)"/g)) assert.ok(texts.es[key], key);
});

test('every project has texts in both languages and a drawing', () => {
  for (const { id, vehicle, name, text, stack } of projects) {
    assert.ok([name, text, stack].every(bothLanguages), id);
    assert.ok(existsSync(new URL(`../assets/vehicles/${vehicle}.svg`, import.meta.url)), id);
  }
});

test('skills and education exist in both languages', () => {
  for (const { title, text } of [...skills, ...studies]) assert.ok(bothLanguages(title) && bothLanguages(text));
});

test('config uses values that exist', () => {
  const css = readFileSync(new URL('../css/tokens.css', import.meta.url), 'utf8');
  assert.ok(config.palette === 'yellow' || css.includes(`[data-palette='${config.palette}']`), config.palette);
  assert.ok(['auto', 'es', 'en'].includes(config.language), config.language);
  for (const path of [config.photo, config.cv.es, config.cv.en].filter(Boolean)) {
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
  }
  assert.ok(['auto', 'light', 'dark'].includes(config.theme), config.theme);
});
