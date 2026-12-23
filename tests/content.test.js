import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { config } from '../js/config.js';
import { projects } from '../js/data/projects.js';
import { skills, studies } from '../js/data/profile.js';
import { texts } from '../js/data/texts.js';

const bothLanguages = (value) => Boolean(value?.es && value?.en);

test('los textos fijos tienen las mismas claves en los dos idiomas', () => {
  assert.deepEqual(Object.keys(texts.es), Object.keys(texts.en));
});

test('cada data-i18n del HTML existe en los textos', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const [, key] of html.matchAll(/data-i18n(?:-label)?="(\w+)"/g)) assert.ok(texts.es[key], key);
});

test('cada proyecto tiene textos en los dos idiomas y su dibujo', () => {
  for (const { id, vehicle, name, text, stack } of projects) {
    assert.ok([name, text, stack].every(bothLanguages), id);
    assert.ok(existsSync(new URL(`../assets/vehicles/${vehicle}.svg`, import.meta.url)), id);
  }
});

test('habilidades y formación están en los dos idiomas', () => {
  for (const { title, text } of [...skills, ...studies]) assert.ok(bothLanguages(title) && bothLanguages(text));
});

test('la configuración usa valores que existen', () => {
  const css = readFileSync(new URL('../css/tokens.css', import.meta.url), 'utf8');
  assert.ok(config.palette === 'amarillo' || css.includes(`[data-palette='${config.palette}']`), config.palette);
  assert.ok(['auto', 'es', 'en'].includes(config.language), config.language);
  for (const path of [config.photo, config.cv.es, config.cv.en].filter(Boolean)) {
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
  }
  assert.ok(['auto', 'light', 'dark'].includes(config.theme), config.theme);
});
