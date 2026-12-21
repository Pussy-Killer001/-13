export const STORAGE_KEYS = {
  theme: "theme",
  favorites: "favorites",
  filters: "filters",
  visits: "visits",
  draft: "draft",
  contactDraft: "contactDraft"
};

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}