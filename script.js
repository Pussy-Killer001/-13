const developer = {
    name: "Ростислав",
    position: "Frontend Developer",
    age: 18,
    projectCount: 3,
    monthsLearning: 1,
    isAvailable: true
};

console.log("=== Задание 2 ===");
console.log(developer.name);
console.log(developer.position);

console.log("=== Задание 3 ===");
console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);

developer.contacts = {
    email: "Rostislav_krutoi@gmail.com",
    phone: "+996 700 000 000",
    city: "Бишкек"
};

console.log("=== Задание 4 ===");
console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

console.log("=== Задание 5 ===");
const c = "name";
developer.c = "kjhkjh";
console.log(developer[c]);
console.log(developer["contacts"]["city"]);

console.log("=== Задание 6 ===");
console.log("Прежняя профессия:", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] = 2;

console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);

developer.status = "Учусь";
developer.contacts["telegram"] = "@student_demo";

console.log("=== Задание 7 ===");
console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("=== Задание 8 ===");
console.log("name" in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("=== Задание 9 ===");
console.log("middleName" in developer);
console.log(developer.middleName === undefined);
console.log("telegram" in developer.contacts);
console.log(developer.contacts.telegram === null);

developer.tempNote = "Временная запись";
delete developer.tempNote;

console.log("=== Задание 10 ===");
console.log("tempNote" in developer);
console.log(developer.tempNote);

const devNameEl = document.querySelector("#developer-name");
if (devNameEl) {
    devNameEl.textContent = "Привет! Я " + developer.name + " 👋";
}

const devPositionEl = document.querySelector("#developer-position");
if (devPositionEl) {
    devPositionEl.textContent = developer.position;
}

const devCityEl = document.querySelector("#developer-city");
if (devCityEl) {
    devCityEl.textContent = "Город: " + developer.contacts.city;
}

const devEmailEl = document.querySelector("#developer-email");
if (devEmailEl) {
    devEmailEl.textContent = "Email: " + developer.contacts.email;
}

const statProjectsEl = document.querySelector("#stat-projects");
if (statProjectsEl) {
    statProjectsEl.textContent = developer.projectCount;
}

const statExperienceEl = document.querySelector("#stat-experience");
if (statExperienceEl) {
    statExperienceEl.textContent = developer.monthsLearning;
}

const devAvailabilityEl = document.querySelector("#developer-availability");
if (devAvailabilityEl) {
    if (developer.isAvailable === true) {
        devAvailabilityEl.textContent = "Открыт к новым проектам";
    } else {
        devAvailabilityEl.textContent = "Сейчас не принимаю проекты";
    }
}

console.log("=== Задание 15 ===");
console.log(developer.isAvailable);

developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];

console.log("=== ЛР9: Задание 2 ===");
console.log(developer.skills);

console.log("=== ЛР9: Задание 3 ===");
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

console.log("=== ЛР9: Задание 4 ===");
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("До изменения:", oldSkill);
console.log("После изменения:", developer.skills[2]);
developer.skills[2] = "JavaScript";

const skillsCountEl = document.querySelector("#stat-skills");
if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}

console.log("=== ЛР9: Задание 6 ===");
developer.skills.push("React");
console.log("Длина массива после push:", developer.skills.length);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);

console.log("=== ЛР9: Задание 7 ===");
const removedSkill = developer.skills.pop();
console.log("Удаленный навык:", removedSkill);

if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}

console.log("=== ЛР9: Задание 8 ===");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(`Индекс ${i}: ${developer.skills[i]}`);
}

console.log("=== ЛР9: Задание 9 (while) ===");
let w = 0;
while (w < developer.skills.length) {
    console.log(`while: ${developer.skills[w]}`);
    w++;
}

console.log("=== ЛР9: Задание 9 (for...of) ===");
for (const skill of developer.skills) {
    console.log(`for...of: ${skill}`);
}

developer.services = [
    {
        id: "landing",
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой."
    },
    {
        id: "adaptive",
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
    },
    {
        id: "interactive",
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы — скоро на JavaScript."
    },
    {
        id: "webapp",
        icon: "⚙",
        title: "Веб-приложения",
        description: "разработка интерактивных веб-приложений"
    }
];

console.log("=== ЛР9: Задание 11 ===");
console.log("Первый заголовок:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);

function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name);
}
greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total);

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const a = printNumber();
const b = returnNumber();
console.log(a);
console.log(b);

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());

function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    if (!skillsList) return;
    skillsList.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]);
        skillsList.appendChild(tag);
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

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(orderBtn);

    return card;
}

function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    if (!servicesList) return;
    servicesList.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        servicesList.appendChild(card);
    }
}

developer.services[0].title = "Шаринган";
renderSkills(developer.skills);
renderServices(developer.services);

const headerEl = document.querySelector(".header");
const faqSectionEl = document.querySelector("#faq");
const reviewsSectionEl = document.querySelector("#reviews");

console.log("=== ЛР11: Задание 01 ===");
console.log("Шапка найдена:", Boolean(headerEl));
console.log("Блок FAQ найден:", Boolean(faqSectionEl));
console.log("Блок отзывов найден:", Boolean(reviewsSectionEl));

const themeBtn = document.querySelector(".theme-toggle");

console.log("=== ЛР11: Задание 02 ===");
console.log("Кнопка темы:", themeBtn);

if (themeBtn) {
    themeBtn.addEventListener("click", (event) => {
        console.log("=== ЛР11: Задание 03 ===");
        console.log("event.type:", event.type);
        console.log("event.target:", event.target);
    });
}

function updateThemeButton() {
    if (!themeBtn) return;

    const isDark = document.body.classList.contains("dark-theme");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
}

if (themeBtn) {
    updateThemeButton();

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        updateThemeButton();
    });
}

const faqQuestions = document.querySelectorAll(".faq-question");

console.log("=== ЛР11: Задание 06 ===");
console.log("Найдено вопросов FAQ:", faqQuestions.length);

for (const questionBtn of faqQuestions) {
    console.log("Вопрос FAQ:", questionBtn.textContent.trim());
}

faqQuestions.forEach((btn, index) => {
    const item = btn.closest(".faq-item");
    const answer = item ? item.querySelector(".faq-answer") : null;
    const icon = btn.querySelector("span");

    if (answer) {
        if (!answer.id) {
            answer.id = `faq-answer-${index + 1}`;
        }
        btn.setAttribute("aria-controls", answer.id);
    }
    btn.setAttribute("aria-expanded", "false");
    if (icon) {
        icon.textContent = "＋";
    }

    btn.addEventListener("click", () => {
        if (!item) return;

        const isAlreadyOpen = item.classList.contains("active");

        faqQuestions.forEach((otherBtn) => {
            const otherItem = otherBtn.closest(".faq-item");
            const otherIcon = otherBtn.querySelector("span");

            if (otherItem) {
                otherItem.classList.remove("active");
            }
            otherBtn.setAttribute("aria-expanded", "false");
            if (otherIcon) {
                otherIcon.textContent = "＋";
            }
        });

        if (!isAlreadyOpen) {
            item.classList.add("active");
            btn.setAttribute("aria-expanded", "true");
            if (icon) {
                icon.textContent = "−";
            }
        }
    });
});

const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        initials: "АМ",
        rating: 5
    },
    {
        text: "«Хорошо продумана структура разделов и плавные переходы между блоками. Видно прогресс от лабы к лабе.»",
        author: "Тимур К.",
        role: "Учебный отзыв (вымышленный)",
        initials: "ТК",
        rating: 5
    },
    {
        text: "«Понятная подача материала и аккуратная вёрстка компонентов. Отличный пример учебного лендинга.»",
        author: "Данияр С.",
        role: "Учебный отзыв (вымышленный)",
        initials: "ДС",
        rating: 4
    }
];

let currentIndex = 0;

console.log("=== ЛР11: Задание 11 ===");
console.log("Текущий отзыв (индекс 0):", reviews[currentIndex]);

const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRoleEl = document.querySelector("#review-role");
const reviewAvatarEl = document.querySelector(".review-avatar");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];
    if (!review) return;

    if (reviewTextEl) {
        reviewTextEl.textContent = review.text;
    }
    if (reviewAuthorEl) {
        reviewAuthorEl.textContent = review.author;
    }
    if (reviewRoleEl) {
        reviewRoleEl.textContent = review.role;
    }
    if (reviewAvatarEl) {
        reviewAvatarEl.textContent = review.initials;
    }
    if (reviewStarsEl) {
        const filled = "★".repeat(review.rating);
        const empty = "☆".repeat(5 - review.rating);
        reviewStarsEl.textContent = filled + empty;
        reviewStarsEl.setAttribute("aria-label", `Оценка: ${review.rating} из 5 звёзд`);
    }
    if (reviewCounterEl) {
        const currentFormatted = String(currentIndex + 1).padStart(2, "0");
        const totalFormatted = String(reviews.length).padStart(2, "0");
        reviewCounterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

if (prevReviewBtn) {
    prevReviewBtn.addEventListener("click", prevSlide);
}

if (nextReviewBtn) {
    nextReviewBtn.addEventListener("click", nextSlide);
}

renderSlide();

const projects = [
    {
        id: 1,
        title: "Coffee House",
        description: "Атмосферный лендинг кофейни с меню и картой проезда.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2025,
        image: "images/project-1.jpg"
    },
    {
        id: 2,
        title: "Travel Kyrgyz",
        description: "Промо-страница туристических маршрутов по Иссык-Кулю и горам.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-2.jpg"
    },
    {
        id: 3,
        title: "Fitness Club",
        description: "Одностраничный сайт спортивного клуба с расписанием тренировок.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/project-3.jpg"
    },
    {
        id: 4,
        title: "Creative Studio",
        description: "Лендинг дизайн-студии с презентацией услуг и контактами.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2023,
        image: "images/project-4.jpg"
    },
    {
        id: 5,
        title: "Smart Shop",
        description: "Интернет-магазин электроники с каталогом и корзиной товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-5.jpg"
    },
    {
        id: 6,
        title: "Book Store",
        description: "Онлайн-витрина книжного магазина с жанровыми подборками.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-6.jpg"
    },
    {
        id: 7,
        title: "Sneaker Market",
        description: "Магазин спортивной обуви с выбором размера и фильтрацией.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/project-7.jpg"
    },
    {
        id: 8,
        title: "Eco Food",
        description: "Сервис заказа фермерских продуктов с карточками наборов.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/project-8.jpg"
    },
    {
        id: 9,
        title: "Task Manager",
        description: "Веб-приложение для управления задачами и статусами проектов.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-9.jpg"
    },
    {
        id: 10,
        title: "Weather Board",
        description: "Интерактивный прогноз погоды по городам с почасовой шкалой.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-10.jpg"
    },
    {
        id: 11,
        title: "Budget Tracker",
        description: "Калькулятор личных расходов и доходов с категориями трат.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/project-11.jpg"
    },
    {
        id: 12,
        title: "Note Pad",
        description: "Минималистичное приложение для быстрых заметок в браузере.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "images/project-12.jpg"
    }
];

console.log("=== ЛР12: Задание 01 ===");
console.log("Всего проектов в массиве:", projects.length);

const projectTitles = projects.map((project) => project.title);
console.log("=== ЛР12: Задание 04 ===");
console.log("Названия проектов:", projectTitles);

const foundProject = projects.find((project) => project.id === 3);
const missingProject = projects.find((project) => project.id === 999);
console.log("=== ЛР12: Задание 05 ===");
console.log("Найденный проект (id=3):", foundProject);
console.log("Отсутствующий проект (id=999):", missingProject);

const hasReactProject = projects.some((project) => project.technologies.includes("React"));
const hasPythonProject = projects.some((project) => project.technologies.includes("Python"));
console.log("=== ЛР12: Задание 06 ===");
console.log("Есть ли проект с React:", hasReactProject);
console.log("Есть ли проект с Python:", hasPythonProject);

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const img = document.createElement("img");
    img.classList.add("project-card__image");
    img.alt = project.title;

    const svg = `<svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#f2efff"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="#5b3ad7" font-family="Manrope, Arial, sans-serif" font-size="36" font-weight="800">${project.title}</text><text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#737588" font-family="DM Sans, Arial, sans-serif" font-size="20">${project.category.toUpperCase()} · ${project.year}</text></svg>`;
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

    const body = document.createElement("div");
    body.classList.add("project-card__body");

    const header = document.createElement("div");
    header.classList.add("project-card__header");

    const title = document.createElement("h3");
    title.classList.add("project-card__title");
    title.textContent = project.title;

    const year = document.createElement("span");
    year.classList.add("project-card__year");
    year.textContent = String(project.year);

    header.appendChild(title);
    header.appendChild(year);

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

    const meta = document.createElement("div");
    meta.classList.add("project-card__meta");

    const rating = document.createElement("span");
    rating.classList.add("project-card__rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

    meta.appendChild(techList);
    meta.appendChild(rating);

    body.appendChild(header);
    body.appendChild(desc);
    body.appendChild(meta);

    card.appendChild(img);
    card.appendChild(body);

    return card;
}

const projectsListEl = document.getElementById("projects-list");

function renderProjects(projectsList, limit = 4) {
    if (!projectsListEl) return;

    projectsListEl.textContent = "";
    const visibleProjects = projectsList.slice(0, limit);

    visibleProjects.forEach((project) => {
        const card = createProjectCard(project);
        projectsListEl.appendChild(card);
    });
}

function searchProjects(projectsList, searchQuery = "") {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) {
        return projectsList;
    }

    return projectsList.filter((project) =>
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
    );
}

function filterProjects(projectsList, category = "all") {
    if (category === "all") {
        return projectsList;
    }
    return projectsList.filter((project) => project.category === category);
}

function filterByTechnology(projectsList, technology = "all") {
    if (technology === "all") {
        return projectsList;
    }
    return projectsList.filter((project) => project.technologies.includes(technology));
}

function sortProjects(projectsList, sortBy = "default") {
    const result = [...projectsList];

    switch (sortBy) {
        case "name-asc":
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            result.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }

    return result;
}

const countEl = document.getElementById("count");

function updateCounter(count) {
    if (!countEl) return;
    const shownCount = Math.min(count, limit);
    countEl.textContent = `Найдено: ${count} из ${projects.length} (показано ${shownCount})`;
}

let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

const showMoreBtn = document.getElementById("show-more");
const emptyStateEl = document.getElementById("empty-state");

function showMore() {
    limit += 4;
    updateProjects();
}

function updateEmptyState(filteredProjects) {
    const isEmpty = filteredProjects.length === 0;

    if (emptyStateEl) {
        emptyStateEl.classList.toggle("hidden", !isEmpty);
    }
    if (showMoreBtn) {
        showMoreBtn.classList.toggle("hidden", limit >= filteredProjects.length);
    }
}

function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTech = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTech, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

const searchInputEl = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");
const categoryButtons = document.querySelectorAll("#project-filters .category");
const techSelectEl = document.getElementById("tech");
const sortSelectEl = document.getElementById("sort");

if (searchInputEl) {
    searchInputEl.addEventListener("input", () => {
        query = searchInputEl.value;
        limit = 4;
        updateProjects();
    });
}

if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        if (searchInputEl) {
            searchInputEl.value = "";
        }
        query = "";
        limit = 4;
        updateProjects();
    });
}

categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        category = btn.dataset.category || "all";
        limit = 4;
        updateProjects();
    });
});

if (techSelectEl) {
    techSelectEl.addEventListener("change", () => {
        technology = techSelectEl.value;
        limit = 4;
        updateProjects();
    });
}

if (sortSelectEl) {
    sortSelectEl.addEventListener("change", () => {
        sortBy = sortSelectEl.value;
        limit = 4;
        updateProjects();
    });
}

if (showMoreBtn) {
    showMoreBtn.addEventListener("click", showMore);
}

updateProjects();

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

const messageCounter = document.querySelector("#message-counter");
const formFeedback = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, errorEl, message) {
    if (errorEl) {
        errorEl.textContent = message;
    }
    const isInvalid = message !== "";
    if (input) {
        input.classList.toggle("invalid", isInvalid);
        input.classList.toggle("valid", !isInvalid);
        input.setAttribute("aria-invalid", String(isInvalid));
    }
    return !isInvalid;
}

function validateName() {
    if (!nameInput) return false;
    const trimmed = nameInput.value.trim();
    if (!trimmed) {
        return showResult(nameInput, nameError, "Введите ваше имя");
    }
    if (trimmed.length < 2 || trimmed.length > 50) {
        return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
    }
    if (!nameRe.test(trimmed)) {
        return showResult(nameInput, nameError, "Имя может содержать только буквы, пробел и дефис");
    }
    return showResult(nameInput, nameError, "");
}

function validateEmail() {
    if (!emailInput) return false;
    const trimmed = emailInput.value.trim();
    if (!trimmed) {
        return showResult(emailInput, emailError, "Введите email");
    }
    if (!emailRe.test(trimmed)) {
        return showResult(emailInput, emailError, "Введите корректный email");
    }
    return showResult(emailInput, emailError, "");
}

function validatePhone() {
    if (!phoneInput) return false;
    const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
    if (!cleaned) {
        return showResult(phoneInput, phoneError, "Введите номер телефона в формате +996 (700) 123-456");
    }
    if (!phoneRe.test(cleaned)) {
        return showResult(phoneInput, phoneError, "Номер должен начинаться с +996 и содержать 9 цифр");
    }
    return showResult(phoneInput, phoneError, "");
}

function validateService() {
    if (!serviceSelect) return false;
    if (!serviceSelect.value) {
        return showResult(serviceSelect, serviceError, "Выберите услугу из списка");
    }
    return showResult(serviceSelect, serviceError, "");
}

function validateMessage() {
    if (!messageInput) return false;
    const trimmed = messageInput.value.trim();
    if (!trimmed) {
        return showResult(messageInput, messageError, "Введите сообщение о проекте");
    }
    if (trimmed.length < 10) {
        return showResult(messageInput, messageError, "Сообщение должно содержать не менее 10 символов");
    }
    if (trimmed.length > 500) {
        return showResult(messageInput, messageError, "Сообщение не должно превышать 500 символов");
    }
    return showResult(messageInput, messageError, "");
}

function validateAgreement() {
    if (!agreementInput) return false;
    if (!agreementInput.checked) {
        return showResult(agreementInput, agreementError, "Необходимо подтвердить согласие");
    }
    return showResult(agreementInput, agreementError, "");
}

function updateMessageCounter() {
    if (!messageInput || !messageCounter) return;
    messageCounter.textContent = `${messageInput.value.length} / 500`;
}

function formatKyrgyzPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (!digits) {
        return "";
    }
    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);
    if (!digits) {
        return "";
    }

    let formatted = `+996 (${digits.slice(0, 3)}`;
    if (digits.length >= 3) {
        formatted += ")";
    }
    if (digits.length > 3) {
        formatted += ` ${digits.slice(3, 6)}`;
    }
    if (digits.length > 6) {
        formatted += `-${digits.slice(6, 9)}`;
    }
    return formatted;
}

if (phoneInput) {
    phoneInput.addEventListener("input", () => {
        phoneInput.value = formatKyrgyzPhone(phoneInput.value);
    });
    phoneInput.addEventListener("blur", validatePhone);
}

if (nameInput) {
    nameInput.addEventListener("input", validateName);
    nameInput.addEventListener("blur", validateName);
}

if (emailInput) {
    emailInput.addEventListener("input", validateEmail);
    emailInput.addEventListener("blur", validateEmail);
}

if (serviceSelect) {
    serviceSelect.addEventListener("change", validateService);
    serviceSelect.addEventListener("blur", validateService);
}

if (messageInput) {
    messageInput.addEventListener("input", () => {
        updateMessageCounter();
        validateMessage();
    });
    messageInput.addEventListener("blur", validateMessage);
}

if (agreementInput) {
    agreementInput.addEventListener("change", validateAgreement);
}

function clearFormVisualState() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

    fields.forEach((field) => {
        if (!field) return;
        field.classList.remove("invalid", "valid");
        field.removeAttribute("aria-invalid");
    });

    errors.forEach((errEl) => {
        if (errEl) {
            errEl.textContent = "";
        }
    });

    updateMessageCounter();
}

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.classList.remove("success", "error");
        }

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isServiceValid = validateService();
        const isMessageValid = validateMessage();
        const isAgreementValid = validateAgreement();

        const allValid =
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isServiceValid &&
            isMessageValid &&
            isAgreementValid;

        if (!allValid) {
            if (formFeedback) {
                formFeedback.textContent = "Проверьте выделенные поля формы.";
                formFeedback.classList.add("error");
            }
            return;
        }

        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData.entries());
        console.log("=== ЛР13: Данные формы ===", payload);

        contactForm.reset();
        clearFormVisualState();

        if (formFeedback) {
            formFeedback.textContent = "Заявка успешно сформирована локально (тестовый режим без сервера).";
            formFeedback.classList.add("success");
        }
    });
}

const servicesListEl = document.querySelector("#services-list");
if (servicesListEl) {
    servicesListEl.addEventListener("click", (event) => {
        const orderBtn = event.target.closest(".service-order-btn");
        if (!orderBtn) return;

        const chosenService = orderBtn.dataset.service || "";
        if (serviceSelect && chosenService) {
            serviceSelect.value = chosenService;
            validateService();
        }

        if (contactForm) {
            contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        if (nameInput) {
            nameInput.focus();
        }
    });
}

updateMessageCounter();