import { element } from './dom.js';

/** Renders a row of blocks, each with a title and text. */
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
