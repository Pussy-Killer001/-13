import { loadJSON } from "./api.js";

const listEl = document.querySelector("#services-list");
const statusEl = document.querySelector("#services-status");
const retryBtn = document.querySelector("#services-retry");

let servicesData = [];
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

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const desc = document.createElement("p");
  desc.textContent = service.description;

  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("service-order-btn");
  orderBtn.dataset.service = service.id;
  orderBtn.textContent = "Заказать ↗";

  card.append(icon, number, title, desc, orderBtn);
  return card;
}

export function renderServices(items = servicesData) {
  if (!listEl) return;
  const fragment = document.createDocumentFragment();
  items.forEach((service, idx) => fragment.appendChild(createServiceCard(service, idx)));
  listEl.replaceChildren(fragment);
}

export function setServices(items) {
  servicesData = Array.isArray(items) ? items : [];
  renderServices(servicesData);
}

export async function loadServices() {
  if (!listEl || loading) return;
  loading = true;
  listEl.replaceChildren();
  showState("loading", "Загрузка услуг...");

  try {
    const data = await loadJSON("services.json");
    if (!Array.isArray(data) || data.length === 0) {
      setServices([]);
      showState("empty", "Список услуг пока пуст.");
      return;
    }
    setServices(data);
    showState("success", "");
  } catch (err) {
    setServices([]);
    showState("error", `Не удалось загрузить услуги: ${err.message}`);
  } finally {
    loading = false;
    if (retryBtn) retryBtn.disabled = false;
  }
}

retryBtn?.addEventListener("click", loadServices);