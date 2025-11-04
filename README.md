# 🧮 Calculator App

Простой калькулятор на JavaScript с базовыми арифметическими операциями, автоматической сменой темы (светлая / тёмная), вводом только через кнопки.

## 🧾 Task

👉 [Ссылка на задание](https://docs.google.com/document/d/1zpXXeSae-BlcxPKgw3DhxZA92cspVailrPYoaXSYrW8/edit#heading=h.5dt3hghpa22f)

## 🚀 Демо

🔗 [Открыть калькулятор на Firebase](https://innowise-simple-calculator.web.app/)

## ⚙️ Возможности

- ➕ Сложение
- ➖ Вычитание
- ✖️ Умножение
- ➗ Деление
- 🧩 Процент ( % )
- 🔁 Смена знака (+/-)
- 🟰 Равно (=)
- 🔘 Ввод только с кнопок (без клавиатуры)
- 🌗 Автоматическая смена темы через prefers-color-scheme
- 🧹 ESLint + Prettier — единый стиль кода
- 🔧 Lint-staged + Husky (pre-commit) — проверка кода перед коммитом
- ⚡️ Webpack — сборка и оптимизация проекта

## 🧩 Технологии

- HTML5 — структура приложения
- CSS3 (Flex/Grid) — дизайн
- JavaScript (ES6+) — логика калькулятора
- Webpack — сборка модулей
- ESLint + Prettier — контроль качества кода
- lint-staged + Husky — автоматическая проверка при коммите
- Firebase Hosting — деплой приложения

## 📂 Структура проекта

| Файл / Папка            | Тип          | Назначение                                |
| ----------------------- | ------------ | ----------------------------------------- |
| `src/`                  | Папка        | Исходные файлы проекта                    |
| `src/assets/`           | Папка        | Медиа и ресурсы (картинки, иконки и т.п.) |
| `src/modules/`          | Папка        | JS-модули                                 |
| `src/styles/`           | Папка        | CSS / SCSS файлы                          |
| `src/index.html`        | HTML         | Основной HTML-файл                        |
| `src/index.js`          | JS           | Основной JavaScript-код                   |
| `.firebaserc`           | Конфигурация | Конфигурация Firebase проекта             |
| `.gitignore`            | Конфигурация | Исключения Git                            |
| `.prettierignore`       | Конфигурация | Игнорирование файлов для Prettier         |
| `.prettierrc`           | Конфигурация | Настройки Prettier                        |
| `commitlint.config.js`  | JS           | Настройки commitlint                      |
| `eslint.config.js`      | JS           | Настройки ESLint                          |
| `firebase.json`         | JSON         | Настройки Firebase Hosting                |
| `lint-staged.config.js` | JS           | Настройки lint-staged                     |
| `package.json`          | JSON         | Скрипты и зависимости проекта             |
| `package-lock.json`     | JSON         | Фиксированные версии пакетов              |
| `README.md`             | Markdown     | Документация проекта                      |
| `webpack.common.js`     | JS           | Общая конфигурация Webpack                |
| `webpack.dev.js`        | JS           | Конфигурация Webpack для разработки       |
| `webpack.prod.js`       | JS           | Конфигурация Webpack для продакшена       |

## 🧰 Как запустить приложение

### 🔧 Установка зависимостей

```bash
npm install
```

### 🧱 Сборка проекта

```bash
npm run build
```

### 💻 Локальный запуск (режим разработки)

```bash
npm run start
```

## ✅ Проверка и форматирование кода

Проверяет весь код на ошибки ESLint:

```bash
npm run lint
```

Автоматически исправляет ошибки ESLint там, где возможно:

```bash
npm run lint:fix
```

Проверяет, соответствует ли код правилам Prettier:

```bash
npm run format
```

Автоматически форматирует весь код согласно Prettier:

```bash
npm run format:fix
```
