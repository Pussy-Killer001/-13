import { loadJSON } from "./api.js";

const statusEl = document.querySelector("#reviews-status");
const retryBtn = document.querySelector("#reviews-retry");
const textEl = document.querySelector("#review-text");
const authorEl = document.querySelector("#review-author");
const roleEl = document.querySelector("#review-role");
const avatarEl = document.querySelector(".review-avatar");
const starsEl = document.querySelector(".review-stars");
const counterEl = document.querySelector("#review-counter");
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");
const sliderEl = document.querySelector(".reviews-slider");

let reviewsData = [];
let currentIndex = 0;
let intervalId = null;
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

export function startSlider() {
  if (intervalId !== null || reviewsData.length <= 1) return;
  intervalId = setInterval(() => {
    currentIndex = (currentIndex + 1) % reviewsData.length;
    renderSlide();
  }, 5000);
}

export function stopSlider() {
  if (intervalId === null) return;
  clearInterval(intervalId);
  intervalId = null;
}

export function renderSlide() {
  const review = reviewsData[currentIndex];
  if (!review) return;

  if (textEl) textEl.textContent = review.text;
  if (authorEl) authorEl.textContent = review.author;
  if (roleEl) roleEl.textContent = review.role;
  if (avatarEl) avatarEl.textContent = review.initials;
  if (starsEl) {
    starsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    starsEl.setAttribute("aria-label", `Оценка: ${review.rating} из 5 звёзд`);
  }
  if (counterEl) {
    counterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviewsData.length).padStart(2, "0")}`;
  }
}

export function setReviews(items) {
  stopSlider();
  reviewsData = Array.isArray(items) ? items : [];
  currentIndex = 0;
  if (reviewsData.length > 0) {
    renderSlide();
    startSlider();
  }
}

export async function loadReviews() {
  if (loading) return;
  loading = true;
  stopSlider();
  showState("loading", "Загрузка отзывов...");

  try {
    const data = await loadJSON("reviews.json");
    if (!Array.isArray(data) || data.length === 0) {
      setReviews([]);
      showState("empty", "Отзывов пока нет.");
      return;
    }
    setReviews(data);
    showState("success", "");
  } catch (err) {
    setReviews([]);
    showState("error", `Не удалось загрузить отзывы: ${err.message}`);
  } finally {
    loading = false;
    if (retryBtn) retryBtn.disabled = false;
  }
}

prevBtn?.addEventListener("click", () => {
  if (!reviewsData.length) return;
  currentIndex = (currentIndex - 1 + reviewsData.length) % reviewsData.length;
  renderSlide();
});

nextBtn?.addEventListener("click", () => {
  if (!reviewsData.length) return;
  currentIndex = (currentIndex + 1) % reviewsData.length;
  renderSlide();
});

sliderEl?.addEventListener("mouseenter", stopSlider);
sliderEl?.addEventListener("mouseleave", startSlider);
retryBtn?.addEventListener("click", loadReviews);