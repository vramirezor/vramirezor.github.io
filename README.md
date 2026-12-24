# Valentina Ramirez's portfolio

A bilingual (Spanish and English) site in plain HTML, CSS and JavaScript. No frameworks, no build step.

Live at https://vramirezor.github.io

## Run it locally

JavaScript modules need a local server, so opening `index.html` directly is not enough.

    python -m http.server 8000

Then open http://localhost:8000. The Live Server extension for VS Code works too.

## Where to change things

| To change | Edit |
| --- | --- |
| The photo or the CV PDFs | `assets/` and the paths in `js/config.js` |
| A project | `js/data/projects.js` |
| Skills or education | `js/data/profile.js` |
| Any other text | `js/data/texts.js` (and the initial text in `index.html`) |
| The active palette, default language or theme | `js/config.js` |
| Palette colors and fonts | `css/tokens.css` |
| The street, the walker and the buildings | `assets/street/` |
| Where each shop is | `js/data/shops.js` |

## How it is organized

- `js/main.js` wires the modules together. Each module does one thing: language, theme, street, columns.
- Content is separate from code, so adding a project never touches the logic.
- `npm test` checks that no translation, shop or file is missing (requires Node 20 or later).
