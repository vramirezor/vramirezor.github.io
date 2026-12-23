/** Stores preferences. The page still works if the browser blocks storage. */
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
    // Without storage, the preference only lasts for this visit.
  }
}
