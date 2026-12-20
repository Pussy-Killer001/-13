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

// =========================================================================
// ЛР14 / ЗАДАНИЕ 03: Сохранение темы в localStorage и восстановление
// =========================================================================
// Цель: при загрузке страницы прочитать сохранённую тему ("dark" или "light"),
// применить класс "dark-theme" к document.body, обновить иконку (☀ / ☾) и aria-pressed.
// При клике по кнопке переключать тему и сохранять выбор в localStorage по ключу "theme".
const THEME_STORAGE_KEY = "theme";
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

// Восстанавливаем тему при загрузке страницы из localStorage
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
applyTheme(savedTheme === "dark");

if (themeBtn) {
    themeBtn.addEventListener("click", (event) => {
        console.log("=== ЛР11: Задание 03 ===");
        console.log("event.type:", event.type);
        console.log("event.target:", event.target);

        const nextIsDark = !document.body.classList.contains("dark-theme");
        applyTheme(nextIsDark);
        localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? "dark" : "light");
    });
}

// =========================================================================
// ЛР14 / ЗАДАНИЕ 06: Счётчик загрузок текущей вкладки в sessionStorage
// =========================================================================
// Цель: использовать sessionStorage (хранит данные только в рамках текущей вкладки
// до её закрытия, переживает F5, но в новой вкладке счётчик начинается заново).
// Увеличиваем счётчик при каждой загрузке и выводим число в элемент #session-visits.
const SESSION_VISITS_KEY = "visits";
const sessionVisits = Number(sessionStorage.getItem(SESSION_VISITS_KEY) ?? 0) + 1;
sessionStorage.setItem(SESSION_VISITS_KEY, String(sessionVisits));

const sessionVisitsEl = document.querySelector("#session-visits");
if (sessionVisitsEl) {
    sessionVisitsEl.textContent = String(sessionVisits);
}
console.log("=== ЛР14: Задание 06 (sessionStorage visits) ===", sessionVisits);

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

// =========================================================================
// ЛР14 / ЗАДАНИЯ 09–10: Автоматический слайдер и управление таймером
// =========================================================================
// Задание 09: запускаем автопереключение слайдов каждые 5000 мс через nextSlide().
// Задание 10: реализуем startSlider() и stopSlider() с хранением ID в intervalId,
// защитой от дублирования (если intervalId !== null — выходим), сбросом в null
// после clearInterval и паузой при наведении курсора (mouseenter / mouseleave).
const reviewsSliderEl = document.querySelector(".reviews-slider");
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    if (intervalId === null) return;
    clearInterval(intervalId);
    intervalId = null;
}

if (reviewsSliderEl) {
    reviewsSliderEl.addEventListener("mouseenter", stopSlider);
    reviewsSliderEl.addEventListener("mouseleave", startSlider);
}

startSlider();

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

// =========================================================================
// ЛР14 / ЗАДАНИЕ 01: Преобразование массива projects в JSON и обратно
// =========================================================================
// Цель: проверить JSON.stringify() и JSON.parse(), убедиться, что JSON — это строка
// (typeof === "string"), а после parse() восстанавливается массив той же длины.
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("=== ЛР14: Задание 01 (JSON stringify / parse) ===");
console.log("typeof jsonProjects:", typeof jsonProjects);
console.log("Восстановлено проектов:", restoredProjects.length, "из", projects.length);

// =========================================================================
// ЛР14 / ЗАДАНИЯ 07–08: Избранные проекты (храним только ID в localStorage)
// =========================================================================
// Задание 07: читаем массив ID из localStorage ("favorites") с защитой через try/catch
// и ??. Функция toggleFavorite(id) добавляет ID через push() или удаляет через filter(),
// сохраняет в localStorage и вызывает updateProjects(). В карточке создаём кнопку с сердечком
// (♥ / ♡), aria-pressed и aria-label.
// Задание 08: поддерживаем флаг onlyFavorites, обновляем счётчик всех избранных ID,
// фильтруем список до подсчёта и renderProjects(), сбрасываем limit до 4 при переключении.
const FAVORITES_STORAGE_KEY = "favorites";

function loadFavorites() {
    try {
        const raw = localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]";
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        console.warn("Повреждённый JSON в favorites, используем пустой массив:", err);
        return [];
    }
}

let favorites = loadFavorites();
let onlyFavorites = false;

const favoritesFilterBtn = document.getElementById("favorites-filter");
const favoritesCountEl = document.getElementById("favorites-count");

function updateFavoritesCounter() {
    if (favoritesCountEl) {
        favoritesCountEl.textContent = String(favorites.length);
    }
    if (favoritesFilterBtn) {
        favoritesFilterBtn.classList.toggle("active", onlyFavorites);
        favoritesFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
    }
}

function saveFavorites() {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites();
    updateFavoritesCounter();
    updateProjects();
}

function filterFavorites(items) {
    if (!onlyFavorites) {
        return items;
    }
    return items.filter((project) => favorites.includes(project.id));
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const img = document.createElement("img");
    img.classList.add("project-card__image");
    img.alt = project.title;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#f2efff"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="#5b3ad7" font-family="Manrope, Arial, sans-serif" font-size="36" font-weight="800">${project.title}</text><text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#737588" font-family="DM Sans, Arial, sans-serif" font-size="20">${project.category.toUpperCase()} · ${project.year}</text></svg>`;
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

    // Кнопка избранного внутри карточки проекта (ЛР14, задание 07)
    const isFav = favorites.includes(project.id);
    const heartBtn = document.createElement("button");
    heartBtn.type = "button";
    heartBtn.classList.add("favorite-btn");
    if (isFav) {
        heartBtn.classList.add("is-favorite");
    }
    heartBtn.textContent = isFav ? "♥" : "♡";
    heartBtn.setAttribute("aria-pressed", String(isFav));
    heartBtn.setAttribute(
        "aria-label",
        isFav ? `Убрать ${project.title} из избранного` : `Добавить ${project.title} в избранное`
    );
    heartBtn.addEventListener("click", () => toggleFavorite(project.id));

    headerRight.appendChild(year);
    headerRight.appendChild(heartBtn);

    header.appendChild(title);
    header.appendChild(headerRight);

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
    const favSuffix = onlyFavorites ? " · режим: Избранное" : "";
    countEl.textContent = `Найдено: ${count} из ${projects.length} (показано ${shownCount})${favSuffix}`;
}

// =========================================================================
// ЛР14 / ЗАДАНИЕ 04: Сохранение и восстановление фильтров и сортировки
// =========================================================================
// Цель: хранить { category, technology, sortBy } в одном объекте в localStorage,
// восстанавливать при загрузке (только допустимые значения), синхронизировать кнопки
// категорий и <select>, а при любом изменении сохранять состояние.
const FILTERS_STORAGE_KEY = "filters";
const ALLOWED_CATEGORIES = ["all", "landing", "shop", "app"];
const ALLOWED_TECHNOLOGIES = ["all", "HTML", "CSS", "JavaScript", "React"];
const ALLOWED_SORTS = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

const showMoreBtn = document.getElementById("show-more");
const emptyStateEl = document.getElementById("empty-state");
const searchInputEl = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");
const categoryButtons = document.querySelectorAll("#project-filters .category:not(.favorites-toggle)");
const techSelectEl = document.getElementById("tech");
const sortSelectEl = document.getElementById("sort");

function saveFilters() {
    localStorage.setItem(
        FILTERS_STORAGE_KEY,
        JSON.stringify({ category, technology, sortBy })
    );
}

function loadAndApplySavedFilters() {
    try {
        const raw = localStorage.getItem(FILTERS_STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (!saved || typeof saved !== "object") return;

        if (ALLOWED_CATEGORIES.includes(saved.category)) {
            category = saved.category;
        }
        if (ALLOWED_TECHNOLOGIES.includes(saved.technology)) {
            technology = saved.technology;
        }
        if (ALLOWED_SORTS.includes(saved.sortBy)) {
            sortBy = saved.sortBy;
        }
    } catch (err) {
        console.warn("Не удалось прочитать сохранённые фильтры:", err);
    }

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", (btn.dataset.category || "all") === category);
    });
    if (techSelectEl) {
        techSelectEl.value = technology;
    }
    if (sortSelectEl) {
        sortSelectEl.value = sortBy;
    }
}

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

// Единый конвейер обновления каталога: поиск -> категория -> технология -> избранное -> сортировка
function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTech = filterByTechnology(byCategory, technology);
    const byFavorites = filterFavorites(byTech);
    const sorted = sortProjects(byFavorites, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

// =========================================================================
// ЛР14 / ЗАДАНИЕ 11: Debounce (300 мс) для живого поиска проектов
// =========================================================================
// Цель: при быстром вводе в поле поиска отменять прошлый таймер и запускать
// обновление списка только после паузы 300 мс. Переменную query и limit сбрасываем
// сразу, а рендер откладываем через debounce. При клике «Очистить» обновляем сразу.
function debounce(fn) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            fn(...args);
        }, 3000);
    };
}

const debouncedUpdateProjects = debounce(updateProjects, 3000);

if (searchInputEl) {
    searchInputEl.addEventListener("input", () => {
        query = searchInputEl.value;
        limit = 4;
        debouncedUpdateProjects();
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
        saveFilters();
        updateProjects();
    });
});

if (favoritesFilterBtn) {
    favoritesFilterBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        limit = 4;
        updateFavoritesCounter();
        updateProjects();
    });
}

if (techSelectEl) {
    techSelectEl.addEventListener("change", () => {
        technology = techSelectEl.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });
}

if (sortSelectEl) {
    sortSelectEl.addEventListener("change", () => {
        sortBy = sortSelectEl.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });
}

if (showMoreBtn) {
    showMoreBtn.addEventListener("click", showMore);
}

loadAndApplySavedFilters();
updateFavoritesCounter();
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

// Элементы интерфейса статусов формы (ЛР14, задание 14)
const statusEl = document.querySelector("#form-status");
const spinnerEl = document.querySelector("#spinner");
const statusTextEl = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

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

// =========================================================================
// ЛР14 / ЗАДАНИЕ 05: Сохранение черновика сообщения в localStorage
// =========================================================================
// Цель: при каждом вводе (input) в поле сообщения сохранять текст в localStorage
// по ключу "draft". При загрузке страницы восстанавливать текст и обновлять счётчик.
// После успешной отправки формы удалять "draft", а при ошибке — сохранять черновик.
const DRAFT_STORAGE_KEY = "draft";

if (messageInput) {
    messageInput.value = localStorage.getItem(DRAFT_STORAGE_KEY) ?? "";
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
        localStorage.setItem(DRAFT_STORAGE_KEY, messageInput.value);
        updateMessageCounter();
        validateMessage();
    });
    messageInput.addEventListener("blur", validateMessage);
}

if (agreementInput) {
    agreementInput.addEventListener("change", validateAgreement);
}

// Переиспользуемая функция очистки визуальных ошибок и подсветки полей (clearValidation)
function clearValidation() {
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

    if (formFeedback) {
        formFeedback.textContent = "";
        formFeedback.classList.remove("success", "error");
    }
}

// =========================================================================
// ЛР14 / ЗАДАНИЕ 12: Имитация асинхронной отправки через Promise и setTimeout
// =========================================================================
// Цель: вернуть новый Promise, который через задержку (например, 1500 мс)
// разрешается через resolve(...) при success === true и отклоняется через
// reject(new Error(...)) при success === false.
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка успешно отправлена (имитация сервера)!");
            } else {
                reject(new Error("Ошибка при отправке заявки. Попробуйте ещё раз."));
            }
        }, 1500);
    });
}

// =========================================================================
// ЛР14 / ЗАДАНИЕ 14: Управление состояниями интерфейса формы (setState)
// =========================================================================
// Цель: переключать классы ("loading", "success", "error") у #form-status,
// показывать блок статуса (hidden = false), отображать спиннер только в состоянии
// "loading", выводить текст статуса и блокировать кнопку отправки при загрузке.
function setState(type, message = "") {
    if (!statusEl) return;

    statusEl.classList.remove("loading", "success", "error");
    if (type) {
        statusEl.classList.add(type);
    }
    statusEl.hidden = false;

    if (spinnerEl) {
        spinnerEl.hidden = type !== "loading";
    }
    if (statusTextEl) {
        statusTextEl.textContent = message;
    }
    if (sendBtn) {
        sendBtn.disabled = type === "loading";
    }
}

// =========================================================================
// ЛР14 / ЗАДАНИЕ 13: Асинхронная обработка отправки формы (async / await)
// =========================================================================
// Цель: отменить стандартную отправку (preventDefault), защититься от повторного
// сабмита флагом `sending`, прогнать 6 проверок из ЛР13, собрать FormData до отправки,
// перевести форму в "loading", дождаться sendForm(...) через await внутри try/catch/finally.
// При успехе очистить форму, валидацию, счётчик и черновик ("draft"); при ошибке
// оставить введённые данные и черновик; в finally всегда снять флаг и разблокировать кнопку.
let sending = false;

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.classList.remove("success", "error");
        }

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            setState("error", "Проверьте выделенные поля формы.");
            if (formFeedback) {
                formFeedback.textContent = "Проверьте выделенные поля формы.";
                formFeedback.classList.add("error");
            }
            return;
        }

        const data = Object.fromEntries(new FormData(contactForm));
        console.log("=== ЛР14: Данные формы ===", data);

        sending = true;
        setState("loading", "Отправляем заявку...");

        try {
            const shouldSucceed = Math.random() > 0.3;
            const resultMessage = await sendForm(shouldSucceed);

            contactForm.reset();
            clearValidation();
            updateMessageCounter();
            localStorage.removeItem(DRAFT_STORAGE_KEY);

            setState("success", resultMessage);
            if (formFeedback) {
                formFeedback.textContent = resultMessage;
                formFeedback.classList.add("success");
            }
        } catch (err) {
            const errorText = err instanceof Error ? err.message : "Ошибка отправки";
            setState("error", errorText);
            if (formFeedback) {
                formFeedback.textContent = errorText;
                formFeedback.classList.add("error");
            }
        } finally {
            sending = false;
            if (sendBtn) {
                sendBtn.disabled = false;
            }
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