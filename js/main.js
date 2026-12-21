import { initTheme, initSessionVisits } from "./theme.js";
import { initFaq } from "./faq.js";
import { initForm } from "./form.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";
import { runCrudDemo } from "./api-demo.js";

const developer = {
  name: "Ростислав",
  position: "JavaScript Developer",
  projectCount: 4,
  monthsLearning: 2,
  isAvailable: true,
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  contacts: {
    email: "Rostislav_krutoi@gmail.com",
    city: "Бишкек"
  }
};

function renderDeveloperInfo() {
  const nameEl = document.querySelector("#developer-name");
  if (nameEl) nameEl.textContent = `Привет! Я ${developer.name} 👋`;

  const posEl = document.querySelector("#developer-position");
  if (posEl) posEl.textContent = developer.position;

  const cityEl = document.querySelector("#developer-city");
  if (cityEl) cityEl.textContent = `Город: ${developer.contacts.city}`;

  const emailEl = document.querySelector("#developer-email");
  if (emailEl) emailEl.textContent = `Email: ${developer.contacts.email}`;

  const availEl = document.querySelector("#developer-availability");
  if (availEl) {
    availEl.textContent = developer.isAvailable
      ? "Открыт к новым проектам"
      : "Сейчас не принимаю проекты";
  }

  const projectsStat = document.querySelector("#stat-projects");
  if (projectsStat) projectsStat.textContent = String(developer.projectCount);

  const expStat = document.querySelector("#stat-experience");
  if (expStat) expStat.textContent = String(developer.monthsLearning);

  const skillsStat = document.querySelector("#stat-skills");
  if (skillsStat) skillsStat.textContent = String(developer.skills.length);

  const skillsCount = document.querySelector("#skills-count");
  if (skillsCount) skillsCount.textContent = String(developer.skills.length);

  const skillsList = document.querySelector("#skills-list");
  if (skillsList) {
    const fragment = document.createDocumentFragment();
    developer.skills.forEach((skill) => {
      const span = document.createElement("span");
      span.classList.add("skill");
      span.textContent = skill;
      fragment.appendChild(span);
    });
    skillsList.replaceChildren(fragment);
  }
}

window.reloadContent = reload;
window.runCrudDemo = runCrudDemo;

async function init() {
  initTheme();
  initSessionVisits();
  initFaq();
  renderDeveloperInfo();
  initForm();
  await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);