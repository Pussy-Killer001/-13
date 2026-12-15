// ==========================================
// ЗАДАНИЕ 1. Находим исходные блоки
// В index.html: .hero, #about, #statistics, #contact
// Будущие свойства объекта developer (шесть):
// name, position, age, projectCount, monthsLearning, isAvailable
// (вложенный объект contacts добавим отдельно в задании 4)
// ==========================================


// ==========================================
// ЗАДАНИЕ 2. Создаём объект developer
// ==========================================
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


// ==========================================
// ЗАДАНИЕ 3. Проверяем типы
// ==========================================
console.log("=== Задание 3 ===");
console.log(typeof developer.name); // string
console.log(typeof developer.age); // number
console.log(typeof developer.projectCount); // number
console.log(typeof developer.isAvailable); // boolean


// ==========================================
// ЗАДАНИЕ 4. Вложенный объект contacts
// ==========================================
developer.contacts = {
    email: "Rostislav_krutoi@gmail.com",
    phone: "+996 700 000 000",
    city: "Бишкек"
};

console.log("=== Задание 4 ===");
console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);


// ==========================================
// ЗАДАНИЕ 5. Квадратные скобки
// ==========================================
console.log("=== Задание 5 ===");
const c = "name";
developer.c = "kjhkjh";
console.log(developer[c]);
console.log(developer["contacts"]["city"]);


// ==========================================
// ЗАДАНИЕ 6. Изменяем свойства (тот же объект, без повторного const)
// ==========================================
console.log("=== Задание 6 ===");
console.log("Прежняя профессия:", developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1; // было 3, стало 4
developer["monthsLearning"] = 2;

console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);


// ==========================================
// ЗАДАНИЕ 7. Добавляем новые свойства
// ==========================================
developer.status = "Учусь";
developer.contacts["telegram"] = "@student_demo";

console.log("=== Задание 7 ===");
console.log(developer.status);
console.log(developer.contacts.telegram);


// ==========================================
// ЗАДАНИЕ 8. Проверяем наличие свойств через in
// ==========================================
console.log("=== Задание 8 ===");
console.log("name" in developer); // true
console.log("portfolioUrl" in developer); // false
console.log("contacts" in developer); // true
console.log("email" in developer.contacts); // true


// ==========================================
// ЗАДАНИЕ 9. Сравниваем undefined и null
// ==========================================
developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("=== Задание 9 ===");
console.log("middleName" in developer); // true
console.log(developer.middleName === undefined); // true
console.log("telegram" in developer.contacts); // true
console.log(developer.contacts.telegram === null); // true


// ==========================================
// ЗАДАНИЕ 10. Удаляем временное свойство
// ==========================================
developer.tempNote = "Временная запись";
delete developer.tempNote;

console.log("=== Задание 10 ===");
console.log("tempNote" in developer); // false
console.log(developer.tempNote); // undefined


// ==========================================
// ЗАДАНИЕ 11. Имя в .hero
// ==========================================
const devNameEl = document.querySelector("#developer-name");
if (devNameEl) {
    devNameEl.textContent = "Привет! Я " + developer.name + " 👋";
}


// ==========================================
// ЗАДАНИЕ 12. Профессия в .hero
// ==========================================
const devPositionEl = document.querySelector("#developer-position");
if (devPositionEl) {
    devPositionEl.textContent = developer.position;
}


// ==========================================
// ЗАДАНИЕ 13. Город и email в #about
// ==========================================
const devCityEl = document.querySelector("#developer-city");
if (devCityEl) {
    devCityEl.textContent = "Город: " + developer.contacts.city;
}

const devEmailEl = document.querySelector("#developer-email");
if (devEmailEl) {
    devEmailEl.textContent = "Email: " + developer.contacts.email;
}


// ==========================================
// ЗАДАНИЕ 14. Статистика #statistics
// ==========================================
const statProjectsEl = document.querySelector("#stat-projects");
if (statProjectsEl) {
    statProjectsEl.textContent = developer.projectCount;
}

const statExperienceEl = document.querySelector("#stat-experience");
if (statExperienceEl) {
    statExperienceEl.textContent = developer.monthsLearning;
}


// ==========================================
// ЗАДАНИЕ 15. Статус и итоговая проверка
// ==========================================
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


// ==========================================================================
// ЛР9: МАССИВЫ И ЦИКЛЫ В JAVASCRIPT (ПРОЕКТ: GROWING LANDING)
// ==========================================================================

// --- Задание 1: Анализ Growing Landing ---
// Через JS уже выводилось: базовое состояние объекта developer (из ЛР8).
// Статичными оставались: список навыков в HTML и три карточки услуг в #services-list.


// ==========================================================================
// ЧАСТЬ I. МАССИВЫ И ИНДЕКСЫ (ЛР9)
// ==========================================================================

// Задание 2: Массив developer.skills
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];

console.log("=== ЛР9: Задание 2 ===");
console.log(developer.skills);


// Задание 3: Индексы массива
console.log("=== ЛР9: Задание 3 ===");
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);


// Задание 4: Изменяем элемент
console.log("=== ЛР9: Задание 4 ===");
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("До изменения:", oldSkill);
console.log("После изменения:", developer.skills[2]);
developer.skills[2] = "JavaScript"; // Возвращаем исходное значение обратно


// Задание 5: length и статистика
const skillsCountEl = document.querySelector("#stat-skills");
if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}


// ==========================================================================
// ЧАСТЬ II. МЕТОДЫ И ЦИКЛЫ (ЛР9)
// ==========================================================================

// Задание 6: Метод push() (добавление элемента в конец)
console.log("=== ЛР9: Задание 6 ===");
developer.skills.push("React");
console.log("Длина массива после push:", developer.skills.length);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);


// Задание 7: Метод pop() (удаление последнего элемента)
console.log("=== ЛР9: Задание 7 ===");
const removedSkill = developer.skills.pop();
console.log("Удаленный навык:", removedSkill);

if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}


// Задание 8: Классический цикл for
console.log("=== ЛР9: Задание 8 ===");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(`Индекс ${i}: ${developer.skills[i]}`);
}


// Задание 9: Циклы while и for...of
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


// ==========================================================================
// ЧАСТЬ III. МАССИВ ОБЪЕКТОВ И КАРТОЧКИ УСЛУГ (ЛР9)
// ==========================================================================

// Задание 11: Массив объектов developer.services (с id для связи с формой заказа)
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


// ==========================================================================
// ЛР10: ФУНКЦИИ В JAVASCRIPT
// ==========================================================================

// 01
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02
function greet(name) {
    console.log("Привет, " + name);
}
greet("Айбек");
greet("Алина");

// 03
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total);

// 04
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

// 05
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

// 06
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());

// 07
const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

// 08
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 09
function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

// 10
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

// 11
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

// 12
function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    if (!skillsList) return;
    skillsList.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]);
        skillsList.appendChild(tag);
    }
}

// 13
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

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);

    return card;
}

// 14
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    if (!servicesList) return;
    servicesList.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        servicesList.appendChild(card);
    }
}

// 15
developer.services[0].title = "Шаринган";
renderSkills(developer.skills);
renderServices(developer.services);


// ==========================================================================
// ЛР11: СОБЫТИЯ И ИНТЕРАКТИВНОСТЬ В JAVASCRIPT (15 ЗАДАНИЙ)
// ==========================================================================

// --- Задание 01. Проверка исходной страницы ---
const headerEl = document.querySelector(".header");
const faqSectionEl = document.querySelector("#faq");
const reviewsSectionEl = document.querySelector("#reviews");

console.log("=== ЛР11: Задание 01 ===");
console.log("Шапка найдена:", Boolean(headerEl));
console.log("Блок FAQ найден:", Boolean(faqSectionEl));
console.log("Блок отзывов найден:", Boolean(reviewsSectionEl));


// --- Задание 02. Находим кнопку темы ---
const themeBtn = document.querySelector(".theme-toggle");

console.log("=== ЛР11: Задание 02 ===");
console.log("Кнопка темы:", themeBtn);


// --- Задание 03. Реакция на click (проверка event.type и event.target) ---
if (themeBtn) {
    themeBtn.addEventListener("click", (event) => {
        console.log("=== ЛР11: Задание 03 ===");
        console.log("event.type:", event.type);
        console.log("event.target:", event.target);
    });
}


// --- Задание 04 и Задание 05. Переключаем тему, иконку и aria-атрибуты ---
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


// --- Задание 06. Исследуем FAQ ---
const faqQuestions = document.querySelectorAll(".faq-question");

console.log("=== ЛР11: Задание 06 ===");
console.log("Найдено вопросов FAQ:", faqQuestions.length);

for (const questionBtn of faqQuestions) {
    console.log("Вопрос FAQ:", questionBtn.textContent.trim());
}


// --- Задание 07, 08, 09 и 10. Аккордеон FAQ (один открытый ответ, + / −, aria-expanded) ---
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


// --- Задание 11. Массив отзывов и currentIndex ---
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


// --- Задание 12. Функция renderSlide() (без innerHTML) ---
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


// --- Задание 13. Функция nextSlide() ---
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}


// --- Задание 14. Функция prevSlide() ---
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}


// --- Задание 15. Подключение кнопок слайдера и первичный рендер ---
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

if (prevReviewBtn) {
    prevReviewBtn.addEventListener("click", prevSlide);
}

if (nextReviewBtn) {
    nextReviewBtn.addEventListener("click", nextSlide);
}

renderSlide();


// ==========================================================================
// ЛР12: МЕТОДЫ МАССИВОВ, ФИЛЬТРЫ, СОРТИРОВКА И ПОРТФОЛИО
// ==========================================================================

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

// --- Задание 04. Названия проектов (метод map) ---
const projectTitles = projects.map((project) => project.title);
console.log("=== ЛР12: Задание 04 ===");
console.log("Названия проектов:", projectTitles);

// --- Задание 05. Проект по ID (метод find) ---
const foundProject = projects.find((project) => project.id === 3);
const missingProject = projects.find((project) => project.id === 999);
console.log("=== ЛР12: Задание 05 ===");
console.log("Найденный проект (id=3):", foundProject);
console.log("Отсутствующий проект (id=999):", missingProject);

// --- Задание 06. Проверка технологии (методы some и includes) ---
const hasReactProject = projects.some((project) => project.technologies.includes("React"));
const hasPythonProject = projects.some((project) => project.technologies.includes("Python"));
console.log("=== ЛР12: Задание 06 ===");
console.log("Есть ли проект с React:", hasReactProject);
console.log("Есть ли проект с Python:", hasPythonProject);

// --- Задание 07. Создание DOM-карточки проекта (без innerHTML + SVG-заглушка) ---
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

// --- Задание 08. Динамический вывод карточек ---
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

// --- Задание 09. Фильтрация по категориям ---
function filterProjects(projectsList, category = "all") {
    if (category === "all") {
        return projectsList;
    }
    return projectsList.filter((project) => project.category === category);
}

// --- Задание 10. Фильтрация по технологиям ---
function filterByTechnology(projectsList, technology = "all") {
    if (technology === "all") {
        return projectsList;
    }
    return projectsList.filter((project) => project.technologies.includes(technology));
}

// --- Задание 11. Сортировка проектов ---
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

// --- Задание 12. Счётчик проектов ---
const countEl = document.getElementById("count");

function updateCounter(count) {
    if (!countEl) return;
    const shownCount = Math.min(count, limit);
    countEl.textContent = `Найдено: ${count} из ${projects.length} (показано ${shownCount})`;
}

// --- Задание 13 и 15. Единое состояние приложения ---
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

// --- Задание 14. Пустое состояние (Empty State) и скрытие кнопки «Показать ещё» ---
function updateEmptyState(filteredProjects) {
    const isEmpty = filteredProjects.length === 0;

    if (emptyStateEl) {
        emptyStateEl.classList.toggle("hidden", !isEmpty);
    }
    if (showMoreBtn) {
        showMoreBtn.classList.toggle("hidden", limit >= filteredProjects.length);
    }
}

// --- Задание 15. Главная функция обновления интерфейса (конвейер) ---
function updateProjects() {
    const byCategory = filterProjects(projects, category);
    const byTech = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTech, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

const categoryButtons = document.querySelectorAll("#project-filters .category");
const techSelectEl = document.getElementById("tech");
const sortSelectEl = document.getElementById("sort");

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