import { requestJSON } from "./api.js";

const API_BASE = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

const listEl = document.querySelector("#blog-list");
const statusEl = document.querySelector("#blog-status");
const retryBtn = document.querySelector("#blog-retry");
const moreBtn = document.querySelector("#blog-more");
const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");

let posts = [];
let users = [];
const commentsCache = new Map();
const commentsLoading = new Set();
let searchQuery = "";
let selectedAuthor = "all";
let visibleLimit = PAGE_SIZE;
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

function populateAuthors(list) {
  if (!authorSelect) return;
  const current = authorSelect.value;
  authorSelect.replaceChildren(new Option("Все авторы", "all"));
  list.forEach((user) => {
    const opt = document.createElement("option");
    opt.value = String(user.id);
    opt.textContent = user.name;
    authorSelect.appendChild(opt);
  });
  if ([...authorSelect.options].some((o) => o.value === current)) {
    authorSelect.value = current;
  }
}

function renderComments(container, comments) {
  const fragment = document.createDocumentFragment();
  comments.forEach((comment) => {
    const box = document.createElement("div");
    box.classList.add("blog-comment");

    const author = document.createElement("strong");
    author.textContent = comment.name;

    const body = document.createElement("p");
    body.textContent = comment.body;

    box.append(author, body);
    fragment.appendChild(box);
  });
  container.replaceChildren(fragment);
}

async function toggleComments(postId, container, button) {
  if (commentsLoading.has(postId)) return;
  if (!container.hidden) {
    container.hidden = true;
    button.textContent = "Читать подробнее";
    return;
  }

  container.hidden = false;
  if (commentsCache.has(postId)) {
    renderComments(container, commentsCache.get(postId));
    button.textContent = "Скрыть комментарии";
    return;
  }

  commentsLoading.add(postId);
  button.disabled = true;
  button.textContent = "Загрузка...";

  try {
    const comments = await requestJSON(`${API_BASE}/posts/${postId}/comments`);
    commentsCache.set(postId, comments);
    renderComments(container, comments);
    button.textContent = "Скрыть комментарии";
  } catch (err) {
    const errText = document.createElement("p");
    errText.textContent = `Ошибка комментариев: ${err.message}`;
    container.replaceChildren(errText);
    button.textContent = "Повторить";
  } finally {
    commentsLoading.delete(postId);
    button.disabled = false;
  }
}

function filterPosts() {
  const q = searchQuery.trim().toLowerCase();
  return posts.filter((post) => {
    const matchAuthor = selectedAuthor === "all" || post.userId === Number(selectedAuthor);
    const matchTitle = !q || post.title.toLowerCase().includes(q);
    return matchAuthor && matchTitle;
  });
}

function createBlogCard(post, author) {
  const card = document.createElement("article");
  card.classList.add("blog-card");

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.textContent = post.body;

  const authorName = document.createElement("span");
  authorName.classList.add("blog-author");
  authorName.textContent = author?.name ?? "Неизвестный автор";

  const commentsBox = document.createElement("div");
  commentsBox.classList.add("blog-comments");
  commentsBox.hidden = true;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.classList.add("blog-toggle-btn");
  toggleBtn.textContent = "Читать подробнее";
  toggleBtn.addEventListener("click", () => toggleComments(post.id, commentsBox, toggleBtn));

  card.append(title, body, authorName, toggleBtn, commentsBox);
  return card;
}

function renderBlog() {
  if (!listEl) return;
  const filtered = filterPosts();
  if (filtered.length === 0) {
    listEl.replaceChildren();
    showState("empty", "Публикации не найдены.");
    if (moreBtn) moreBtn.hidden = true;
    return;
  }

  showState("success", "");
  const fragment = document.createDocumentFragment();
  filtered.slice(0, visibleLimit).forEach((post) => {
    const author = users.find((u) => u.id === post.userId);
    fragment.appendChild(createBlogCard(post, author));
  });
  listEl.replaceChildren(fragment);
  if (moreBtn) moreBtn.hidden = visibleLimit >= filtered.length;
}

export async function loadBlog() {
  if (!listEl || loading) return;
  loading = true;
  listEl.replaceChildren();
  if (moreBtn) moreBtn.hidden = true;
  showState("loading", "Загрузка публикаций...");

  try {
    const [postsData, usersData] = await Promise.all([
      requestJSON(`${API_BASE}/posts`),
      requestJSON(`${API_BASE}/users`)
    ]);
    posts = Array.isArray(postsData) ? postsData : [];
    users = Array.isArray(usersData) ? usersData : [];
    populateAuthors(users);
    renderBlog();
  } catch (err) {
    showState("error", `Не удалось загрузить блог: ${err.message}`);
  } finally {
    loading = false;
    if (retryBtn) retryBtn.disabled = false;
  }
}

searchInput?.addEventListener("input", () => {
  searchQuery = searchInput.value;
  visibleLimit = PAGE_SIZE;
  renderBlog();
});

authorSelect?.addEventListener("change", () => {
  selectedAuthor = authorSelect.value;
  visibleLimit = PAGE_SIZE;
  renderBlog();
});

moreBtn?.addEventListener("click", () => {
  visibleLimit += PAGE_SIZE;
  renderBlog();
});

retryBtn?.addEventListener("click", loadBlog);