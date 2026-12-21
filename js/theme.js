import { STORAGE_KEYS } from "./storage.js";

export function initTheme() {
  const themeBtn = document.querySelector(".theme-toggle");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    if (!themeBtn) return;

    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
  }

  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) === "dark");

  themeBtn?.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("dark-theme");
    applyTheme(nextIsDark);
    localStorage.setItem(STORAGE_KEYS.theme, nextIsDark ? "dark" : "light");
  });
}

export function initSessionVisits() {
  const visits = Number(sessionStorage.getItem(STORAGE_KEYS.visits) ?? 0) + 1;
  sessionStorage.setItem(STORAGE_KEYS.visits, String(visits));

  const el = document.querySelector("#session-visits");
  if (el) el.textContent = String(visits);
}