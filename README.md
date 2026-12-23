# Portafolio de Valentina Ramírez

Sitio en HTML, CSS y JavaScript, sin frameworks ni instalación.

## Verlo en el computador

Los módulos de JavaScript necesitan un servidor local; abrir `index.html` con doble clic no basta.

    python -m http.server 8000

Luego abre http://localhost:8000. En VS Code también sirve la extensión Live Server.

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| La foto o el PDF de la CV | `assets/` y las rutas en `js/config.js` |
| Un proyecto | `js/data/projects.js` |
| Habilidades o formación | `js/data/profile.js` |
| Los demás textos | `js/data/texts.js` (y el texto inicial en `index.html`) |
| La paleta activa, el idioma o el tema inicial | `js/config.js` |
| Los colores de cada paleta y las letras | `css/tokens.css` |
| Los vehículos | `assets/vehicles/` |

## Cómo está organizado

- `js/main.js` conecta las piezas; cada módulo hace una sola cosa: idioma, tema, parqueadero, columnas.
- El contenido está separado del código: agregar un proyecto no toca la lógica.
- `npm test` revisa que no falte ninguna traducción ni dibujo (necesita Node 20 o superior).
