# Енциклопедія персонажів

[![CI/CD](https://github.com/annochka-qw/rick-morty-encyclopedia/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/annochka-qw/rick-morty-encyclopedia/actions/workflows/ci-cd.yml)

React + Vite застосунок для перегляду персонажів, локацій та епізодів з [Rick and Morty API](https://rickandmortyapi.com/).

**Працюючий сайт:** https://annochka-qw.github.io/rick-morty-encyclopedia/

## Можливості

- **Персонажі:** сітка карток (фото, ім'я, статус, вид, планета походження, останнє відоме місце), пошук за ім'ям (кнопка «Знайти» або Enter), фільтр за статусом, пагінація, лічильник знайдених.
- **Сторінка персонажа** (`#/character/:id`): стать, тип, походження, останнє місце й список усіх епізодів, у яких він з'являється.
- **Локації** (`#/locations`): тип, вимір, кількість мешканців.
- **Епізоди** (`#/episodes`): код серії, назва, дата виходу, кількість персонажів.
- Стани інтерфейсу: завантаження; помилка мережі з кнопкою «Повторити»; «Нічого не знайдено».
- Фільтри й номер сторінки зберігаються в адресі, тому кнопка «Назад» браузера повертає до того самого списку.

## Валідація

- Статус фільтра — лише `alive`, `dead` або `unknown`; інші значення не потрапляють у запит.
- Номер сторінки та id персонажа — лише додатні цілі числа; некоректний id з адреси не надсилається в API.
- Порожнє ім'я в пошуку не надсилається, поле показує підказку.
- Відповідь API перевіряється на очікувану структуру; некоректна відповідь показується як помилка.

## Запуск

```bash
npm install      # встановити залежності
npm run dev      # запустити dev-сервер
npm run test:run # прогнати всі тести один раз
```

Інші команди: `npm test` (тести в режимі спостереження), `npm run lint` (ESLint), `npm run build`.

## Структура

```
src/
  api/          # client.js, characters.js, locations.js, episodes.js — fetch лише тут
  components/   # CharacterList, CharacterCard, SearchBar, Pagination, сторінки та *.test.jsx
  hooks/        # useRequest — стан завантаження, помилки й повтору запиту
  utils/        # buildQuery, formatStatus, formatGender, formatPlace, getPageRange, parseId, parseListParams
  App.jsx       # навігація та маршрути
  setupTests.js
.github/workflows/ci-cd.yml # check (lint → test → build) і deploy на GitHub Pages
```

## Тести

Vitest + React Testing Library + user-event + jest-dom, середовище `jsdom`. Мережеві запити замоковано (`fetch` у тестах API, модулі API в тестах компонентів).

- модульні тести утиліт — `src/utils/*.test.js`;
- тести API-модулів — `src/api/*.test.js`;
- тести компонентів і сторінок — `src/components/*.test.jsx`.

## CI/CD

Workflow `.github/workflows/ci-cd.yml` запускається на `push` і `pull_request` у `main`:

1. **check** — `npm ci` → `npm run lint` → `npm run test:run` → `npm run build`;
2. **deploy** — лише для `push` у `main` і лише після успішного `check`; публікує `dist` на GitHub Pages.
