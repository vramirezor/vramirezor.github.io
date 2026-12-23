import { element } from './dom.js';

/**
 * El parqueadero: dibuja los puestos y muestra la ficha del elegido.
 * Recibe todo lo que necesita, así que no conoce ni el idioma guardado ni el resto de la página.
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
  const image = element('img', {
    src: `assets/vehicles/${project.vehicle}.svg`, alt: '', width: 140, height: 262,
  });
  const vehicle = element('span', {
    className: project.singleLight ? 'vehicle vehicle--single' : 'vehicle',
    children: [image],
  });
  const name = element('span', { className: 'bay__name' });
  const button = element('button', {
    type: 'button',
    className: 'bay',
    children: [element('span', { className: 'bay__number', text: String(number) }), vehicle, name],
  });
  button.addEventListener('click', onClick);
  return { button, name };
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
