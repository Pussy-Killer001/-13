// ==========================================
// ЗАДАНИЕ 1. Динамическая страница «Обо мне»
// ==========================================
console.log("Growing Landing: JavaScript подключён");

const studentName = "Ростислав";            // Имя студента
const studentJob = "Software Engineering"; // Направление / профессия
const studentCity = "Кара-Балта";          // Город проживания
const isStudent = true;                    // Логический флаг: является ли студентом

let studentAge = 18;                       // Текущий возраст
const yearSuffix = " лет";                 // Суффикс 
let fullAgeText = studentAge + yearSuffix; // Конкатенация возраста и строки

// Вывод первичной информации в консоль
console.log("Имя:", studentName);
console.log("Профессия:", studentJob);
console.log("Возраст:", studentAge);
console.log("Студент:", isStudent);

// Привязка данных к элементам DOM на странице about.html
document.querySelector('#profile-name').textContent = studentName;
document.querySelector('#profile-job').textContent = studentJob;
document.querySelector('#profile-city').textContent = studentCity;
document.querySelector('#currentAge').textContent = fullAgeText;

// Заполняем блок «Информация обо мне»
document.querySelector('#info-name').textContent = studentName;
document.querySelector('#info-job').textContent = studentJob.toLowerCase();
document.querySelector('#info-city').textContent = studentCity;
document.querySelector('#info-age').textContent = fullAgeText;
document.querySelector('#info-student').textContent = isStudent ? "Да" : "Нет";


// ==========================================
// ЗАДАНИЕ 2. Статистика и вычисления
// ==========================================
let completedProjects = 5; // Количество завершенных учебных проектов
let newProjects = 2;       // Новые / незавершенные проекты
let studyMonths = 6;       // Общее количество месяцев обучения

// 1. Арифметические операторы (+, -, *, /, %)
let totalProjects = completedProjects + newProjects;   // Сложение (+) -> 7
let remainingProjects = totalProjects - 2;              // Вычитание (-) -> 5
let estimatedHours = totalProjects * 5;               // Умножение (*) -> 35 часов
let averagePerMonth = (totalProjects / studyMonths).toFixed(1); // Деление (/) -> 1.2
let remainder = totalProjects % 2;                    // Остаток от деления (%) -> 1

console.log("Завершено проектов:", completedProjects);
console.log("Добавлено новых:", newProjects);
console.log("Всего проектов (+):", totalProjects); 
console.log("Среднее за месяц (/):", averagePerMonth);
console.log("Остаток от деления на 2 (%):", remainder);

// 2. Демонстрация операторов присваивания (=, +=, -=, ++, --)
let counter = 10; 
console.log("Старт counter:", counter); // 10

counter += 5; // Увеличение на 5 (результат: 15)
console.log("После += 5:", counter);

counter -= 3; // Уменьшение на 3 (результат: 12)
console.log("После -= 3:", counter);

counter++;    // Инкремент: увеличение на 1 (результат: 13)
console.log("После ++:", counter);

counter--;    // Декремент: уменьшение на 1 (результат: 12)
console.log("После --:", counter);

// 3. Преобразование типов (Number и String)
let textNumber = "5";                    
let convertedNumber = Number(textNumber); // Явное преобразование в number (5)
let mathResult = convertedNumber + 2;     // Математическое сложение: 5 + 2 = 7

let numberToConvert = 42;
let stringResult = String(numberToConvert); // Преобразование числа обратно в строку "42"

// Вывод рассчитанных показателей статистики в блоки на HTML-странице
document.querySelector('#stats-all-projects').textContent = totalProjects;
document.querySelector('#stats-completed').textContent = completedProjects;
document.querySelector('#stats-avg').textContent = averagePerMonth;
document.querySelector('#stats-months').textContent = studyMonths;


// ==========================================
// ЗАДАНИЕ 3. Строки и описание профиля
// ==========================================
const projectName = "Growing Landing"; // Название учебного проекта

console.log("Длина имени (.length):", studentName.length); 
console.log("Название проекта в верхнем регистре (.toUpperCase()):", projectName.toUpperCase()); 
console.log("Профессия в нижнем регистре (.toLowerCase()):", studentJob.toLowerCase()); 

// Формирование предложений двумя способами
const concatenationText = "Меня зовут " + studentName + ", я работаю над проектом " + projectName + ".";
const templateString = `Я ${studentName}, моя профессия — ${studentJob}. Добро пожаловать на ${projectName}!`;

console.log("Конкатенация (+):", concatenationText);
console.log("Шаблонная строка (` `):", templateString);

// Чтение текущего текста из HTML-элемента, проверка и замена
const oldElementText = document.querySelector('#bio-preview').textContent;
console.log("Текст элемента до изменения из DOM:", oldElementText);

// Заменяем текст на динамическую шаблонную строку
document.querySelector('#bio-preview').textContent = templateString;
document.querySelector('#info-desc').textContent = templateString;


// ==========================================
// ЗАДАНИЕ 4. Проверка типов и диагностика
// ==========================================
console.log("typeof имени (studentName):", typeof studentName);       // string
console.log("typeof возраста (studentAge):", typeof studentAge);     // number
console.log("typeof статуса (isStudent):", typeof isStudent);         // boolean

console.log("'5' + 2 результат:", "5" + 2); 
// Пояснение: Происходит конкатенация строк, так как первый операнд — строка. Итог: "52"

console.log("Number('5') + 2 результат:", Number("5") + 2); 
// Пояснение: Функция Number() превращает строку в число, срабатывает математическое сложение. Итог: 7

console.log("Number('Привет') результат:", Number("Привет")); 
// Пояснение: NaN выводится, так как текст невозможно математически интерпретировать как число.
