import { element } from './dom.js';
import { shops } from './data/shops.js';

/**
 * The street: renders one button per shop and shows the project of the selected one.
 * It receives everything it needs, so it knows nothing about stored settings or the rest of the page.
 */
export function createStreet({ view, scene, list, card, projects }) {
  let selected = projects[0];
  let language;

  const buttons = projects.map((project) => createShop(shops[project.shop], () => select(project)));
  list.append(...buttons.map(({ button }) => button));
  scene.addEventListener('click', (event) => select(projectAt(event)));

  function select(project) {
    if (!project) return;
    selected = project;
    update();
    card.scrollIntoView({ block: 'nearest' });
  }

  function projectAt({ clientX }) {
    const { left, width } = scene.getBoundingClientRect();
    const x = ((clientX - left) / width) * 320;
    return projects.find(({ shop }) => x >= shops[shop].left && x <= shops[shop].left + shops[shop].width);
  }

  function update() {
    projects.forEach((project, index) => {
      const { button, name } = buttons[index];
      name.textContent = project.name[language];
      button.setAttribute('aria-pressed', project === selected);
    });
    walkTo(shops[selected.shop].stop);
    card.replaceChildren(...createCard(selected, language));
  }

  /** Moves the walker and, when the street does not fit on screen, follows it. */
  function walkTo(stop) {
    scene.style.setProperty('--stop', stop);
    view.scrollLeft = (stop / 320) * scene.offsetWidth - view.clientWidth / 2;
  }

  return {
    render(nextLanguage) {
      language = nextLanguage;
      update();
    },
  };
}

function createShop({ left, width }, onClick) {
  const name = element('span', { className: 'shop__name pixel-box' });
  const button = element('button', {
    type: 'button',
    className: 'shop',
    style: `--left: ${left}; --width: ${width}`,
    children: [name],
  });
  button.addEventListener('click', onClick);
  return { button, name };
}

function createCard(project, language) {
  return [
    element('h3', { text: project.name[language] }),
    element('div', {
      className: 'project__text',
      children: [
        element('p', { text: project.text[language] }),
        element('p', { className: 'project__stack', text: project.stack[language] }),
      ],
    }),
  ];
}
