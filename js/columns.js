import { element } from './dom.js';

/** Dibuja una fila de bloques con título y texto. */
export function renderColumns(container, items, language) {
  container.replaceChildren(
    ...items.map(({ title, text }) => element('div', {
      children: [
        element('h3', { text: title[language] }),
        element('p', { text: text[language] }),
      ],
    })),
  );
}
