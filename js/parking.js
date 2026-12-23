import { element } from './dom.js';

const SVG = 'http://www.w3.org/2000/svg';

/**
 * The parking lot: renders the bays and shows the ticket of the selected one.
 * It receives everything it needs, so it knows nothing about stored settings or the rest of the page.
 */
export function createParking({ bays, ticket, projects }) {
  let selectedId = projects[0].id;
  let language;
  let spotLabel;

  const buttons = projects.map((project, index) => createBay(project, index + 1, () => select(project.id)));
  bays.append(...buttons.map(({ button }) => button));

  function select(id) {
    selectedId = id;
    update();
    ticket.scrollIntoView({ block: 'nearest' });
  }

  function update() {
    projects.forEach((project, index) => {
      const { button, name } = buttons[index];
      const isSelected = project.id === selectedId;
      name.textContent = project.name[language];
      button.setAttribute('aria-pressed', isSelected);
      if (isSelected) ticket.replaceChildren(...createTicket(project, index + 1, language, spotLabel));
    });
  }

  return {
    render(nextLanguage, nextSpotLabel) {
      language = nextLanguage;
      spotLabel = nextSpotLabel;
      update();
    },
  };
}

function createBay(project, number, onClick) {
  const vehicle = element('span', {
    className: project.singleLight ? 'vehicle vehicle--single' : 'vehicle',
  });
  vehicle.append(createDrawing(project.vehicle));
  const name = element('span', { className: 'bay__name' });
  const button = element('button', {
    type: 'button',
    className: 'bay',
    children: [element('span', { className: 'bay__number', text: String(number) }), vehicle, name],
  });
  button.addEventListener('click', onClick);
  return { button, name };
}

/** With <use>, the drawing inherits the page's color variables. */
function createDrawing(vehicle) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 -12 140 262');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG, 'use');
  use.setAttribute('href', `assets/vehicles/${vehicle}.svg#vehicle`);
  svg.append(use);
  return svg;
}

function createTicket(project, number, language, spotLabel) {
  return [
    element('div', {
      className: 'ticket__stub',
      children: [
        element('p', { text: spotLabel }),
        element('p', { className: 'ticket__number', text: String(number) }),
      ],
    }),
    element('div', {
      className: 'ticket__body',
      children: [
        element('h3', { text: project.name[language] }),
        element('p', { text: project.text[language] }),
        element('p', { className: 'ticket__stack', text: project.stack[language] }),
      ],
    }),
  ];
}
