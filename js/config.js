/**
 * Configuración global del sitio. Es lo primero que hay que mirar para cambiarlo.
 *
 * palette:  'amarillo', 'rosa' o 'gris'. Los colores de cada una están en css/tokens.css.
 * language: 'auto' (el del navegador del visitante), 'es' o 'en'.
 * theme:    'auto' (el del sistema del visitante), 'light' o 'dark'.
 * photo:    ruta de la foto, vertical. Con '' no se muestra.
 * cv:       el PDF que se descarga en cada idioma.
 *
 * Si un visitante usa los botones de idioma o modo oscuro, su elección gana.
 */
export const config = {
  palette: 'amarillo',
  language: 'auto',
  theme: 'auto',
  photo: 'assets/foto.jpg',
  cv: {
    es: 'assets/cv/Valentina_Ramirez_CV.pdf',
    en: 'assets/cv/Valentina_Ramirez_CV_EN.pdf',
  },
};
