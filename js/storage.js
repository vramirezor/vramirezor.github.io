/** Recuerda preferencias. Si el navegador lo bloquea, la página sigue funcionando. */
export function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Sin almacenamiento, la preferencia dura solo esta visita.
  }
}
