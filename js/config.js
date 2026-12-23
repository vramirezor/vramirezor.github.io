/**
 * Global site settings. Start here when changing how the site looks or behaves.
 *
 * palette:  'yellow', 'pink' or 'gray'. Their colors live in css/tokens.css.
 * language: 'auto' (the visitor's browser language), 'es' or 'en'.
 * theme:    'auto' (the visitor's system theme), 'light' or 'dark'.
 * photo:    path to a portrait photo. Use '' to hide it.
 * cv:       the PDF downloaded in each language.
 *
 * A visitor's choice of language or theme always overrides these values.
 */
export const config = {
  palette: 'pink',
  language: 'auto',
  theme: 'auto',
  photo: 'assets/photo.jpg',
  cv: {
    es: 'assets/cv/Valentina_Ramirez_CV.pdf',
    en: 'assets/cv/Valentina_Ramirez_CV_EN.pdf',
  },
};
