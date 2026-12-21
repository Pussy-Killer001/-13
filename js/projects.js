import { loadJSON } from "./api.js";
import { STORAGE_KEYS, readJSON, writeJSON } from "./storage.js";
import { debounce } from "./utils.js";

const ALLOWED_CATEGORIES = ["all", "landing", "shop", "app"];
const ALLOWED_TECHNOLOGIES = ["all", "HTML", "CSS", "JavaScript", "React"];
const ALLOWED_SORTS = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

const listEl = document.getElementById("projects-list");
const statusEl = document.getElementById("projects-status");
const retryBtn = document.getElementById("projects-retry");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");
const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");
const categoryButtons = document.querySelectorAll("#project-filters .category:not(.favorites-toggle)");
const favoritesBtn = document.getElementById("favorites-filter");
const favoritesCountEl = document.getElementById("favorites-count");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");

let projectsData = [];
let favorites = Array.isArray(readJSON(STORAGE_KEYS.favorites, []))
  ? readJSON(STORAGE_KEYS.favorites, [])
  : [];
let onlyFavorites = false;
let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let loading = false;

function showState(type, message = "") {
  if (statusEl) {
    statusEl.hidden = !message;
    statusEl.textContent = message;
    statusEl.classList.toggle("is-error", type === "error");
    statusEl.classList.toggle("is-empty", type === "empty");
  }
  if (retryBtn) {
    retryBtn.hidden = type !== "error";
    retryBtn.disabled = loading;
  }
}

function saveFilters() {
  writeJSON(STORAGE_KEYS.filters, { category, technology, sortBy });
}

function loadFilters() {
  const saved = readJSON(STORAGE_KEYS.filters, null);
  if (!saved || typeof saved !== "object") return;
  if (ALLOWED_CATEGORIES.includes(saved.category)) category = saved.category;
  if (ALLOWED_TECHNOLOGIES.includes(saved.technology)) technology = saved.technology;
  if (ALLOWED_SORTS.includes(saved.sortBy)) sortBy = saved.sortBy;
}

function syncControls() {
  categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", (btn.dataset.category || "all") === category);
  });
  if (techSelect) techSelect.value = technology;
  if (sortSelect) sortSelect.value = sortBy;
}

function updateFavoritesUI() {
  if (favoritesCountEl) favoritesCountEl.textContent = String(favorites.length);
  if (favoritesBtn) {
    favoritesBtn.classList.toggle("active", onlyFavorites);
    favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
  }
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  writeJSON(STORAGE_KEYS.favorites, favorites);
  updateFavoritesUI();
  renderProjects();
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.classList.add("project-card__image");
  img.alt = project.title;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#f2efff"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="#5b3ad7" font-family="Manrope, Arial, sans-serif" font-size="36" font-weight="800">${project.title}</text><text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#737588" font-family="DM Sans, Arial, sans-serif" font-size="20">${String(project.category).toUpperCase()} · ${project.year}</text></svg>`;
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  const body = document.createElement("div");
  body.classList.add("project-card__body");

  const header = document.createElement("div");
  header.classList.add("project-card__header");

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const headerRight = document.createElement("div");
  headerRight.classList.add("project-card__header-right");

  const year = document.createElement("span");
  year.classList.add("project-card__year");
  year.textContent = String(project.year);

  const isFav = favorites.includes(project.id);
  const heartBtn = document.createElement("button");
  heartBtn.type = "button";
  heartBtn.classList.add("favorite-btn");
  if (isFav) heartBtn.classList.add("is-favorite");
  heartBtn.textContent = isFav ? "♥" : "♡";
  heartBtn.setAttribute("aria-pressed", String(isFav));
  heartBtn.setAttribute(
    "aria-label",
    isFav ? `Убрать ${project.title} из избранного` : `Добавить ${project.title} в избранное`
  );
  heartBtn.addEventListener("click", () => toggleFavorite(project.id));

  headerRight.append(year, heartBtn);
  header.append(title, headerRight);

  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  const techList = document.createElement("div");
  techList.classList.add("project-card__techs");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

  const meta = document.createElement("div");
  meta.classList.add("project-card__meta");
  meta.append(techList, rating);

  body.append(header, desc, meta);
  card.append(img, body);
  return card;
}

function getFilteredProjects() {
  const q = query.trim().toLowerCase();
  let items = projectsData.filter((p) => {
    const matchCategory = category === "all" || p.category === category;
    const matchTech = technology === "all" || p.technologies.includes(technology);
    const matchFav = !onlyFavorites || favorites.includes(p.id);
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q));
    return matchCategory && matchTech && matchFav && matchQuery;
  });

  if (sortBy === "name-asc") items = [...items].sort((a, b) => a.title.localeCompare(b.title));
  if (sortBy === "name-desc") items = [...items].sort((a, b) => b.title.localeCompare(a.title));
  if (sortBy === "rating-desc") items = [...items].sort((a, b) => b.rating - a.rating);
  if (sortBy === "year-desc") items = [...items].sort((a, b) => b.year - a.year);

  return items;
}

export function renderProjects() {
  if (!listEl) return;
  const filtered = getFilteredProjects();
  const visible = filtered.slice(0, limit);

  const fragment = document.createDocumentFragment();
  visible.forEach((p) => fragment.appendChild(createProjectCard(p)));
  listEl.replaceChildren(fragment);

  if (countEl) {
    const favSuffix = onlyFavorites ? " · режим: Избранное" : "";
    countEl.textContent = `Найдено: ${filtered.length} из ${projectsData.length} (показано ${visible.length})${favSuffix}`;
  }

  emptyEl?.classList.toggle("hidden", filtered.length > 0);
  if (showMoreBtn) {
    showMoreBtn.classList.toggle("hidden", limit >= filtered.length);
  }
}

export function setProjects(items) {
  projectsData = Array.isArray(items) ? items : [];
  renderProjects();
}

export async function loadProjects() {
  if (!listEl || loading) return;
  loading = true;
  loadFilters();
  syncControls();
  updateFavoritesUI();
  listEl.replaceChildren();
  showState("loading", "Загрузка проектов...");

  try {
    const data = await loadJSON("projects.json");
    if (!Array.isArray(data) || data.length === 0) {
      setProjects([]);
      showState("empty", "Проекты пока не добавлены.");
      return;
    }
    setProjects(data);
    showState("success", "");
  } catch (err) {
    setProjects([]);
    showState("error", `Не удалось загрузить проекты: ${err.message}`);
  } finally {
    loading = false;
    if (retryBtn) retryBtn.disabled = false;
  }
}

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    category = btn.dataset.category || "all";
    limit = 4;
    syncControls();
    saveFilters();
    renderProjects();
  });
});

favoritesBtn?.addEventListener("click", () => {
  onlyFavorites = !onlyFavorites;
  limit = 4;
  updateFavoritesUI();
  renderProjects();
});

techSelect?.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  saveFilters();
  renderProjects();
});

sortSelect?.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  saveFilters();
  renderProjects();
});

const debouncedSearch = debounce(() => {
  query = searchInput?.value ?? "";
  limit = 4;
  renderProjects();
}, 300);

searchInput?.addEventListener("input", debouncedSearch);

clearSearchBtn?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  query = "";
  limit = 4;
  renderProjects();
});

showMoreBtn?.addEventListener("click", () => {
  limit += 4;
  renderProjects();
});

retryBtn?.addEventListener("click", loadProjects);