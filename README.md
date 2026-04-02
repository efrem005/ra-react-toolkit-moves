[![Redux Toolkit](https://github.com/efrem005/ra-react-toolkit-moves/actions/workflows/web.yml/badge.svg)](https://github.com/efrem005/ra-react-toolkit-moves/actions/workflows/web.yml)

## [GitHub Page](https://efrem005.github.io/ra-react-toolkit-moves/)

# Redux Toolkit - Поиск фильмов

===

## Задача

Создать приложение для поиска фильмов через OMDb API с возможностью добавления фильмов в избранное, используя Redux Toolkit.

## Настройка проекта

Создайте новый проект:

```bash
npx degit reduxjs/redux-templates/packages/vite-template-redux movie-search
cd movie-search
npm install
npm run dev
```

## Описание API

**OMDb API**: http://www.omdbapi.com/

**Ключи для API:**

- `64405bd2`
- `9713c5e7`

Или зарегистрируйте свой ключ на сайте.

**Основные эндпоинты:**

- Поиск: `https://www.omdbapi.com?apikey=YOUR_KEY&s=SEARCH_TERM`
- Детали: `https://www.omdbapi.com?apikey=YOUR_KEY&i=MOVIE_ID`

## Функциональные требования

### Обязательная функциональность

**Роутинг и навигация:**

- [X] Главная страница с поиском (`/`)
- [X] Страница деталей фильма (`/movie/:id`)
- [X] Страница избранного (`/favorites`)
- [X] Навигация между страницами

**Поиск фильмов:**

- [X] Поле ввода для поиска
- [X] Кнопка поиска или поиск при нажатии Enter
- [X] Отображение результатов поиска в виде карточек
- [X] Состояния: загрузка, успех, ошибка, "ничего не найдено"
- [X] Показать прелоадер во время запроса

**Детали фильма:**

- [X] Переход к деталям при клике на карточку
- [X] Полная информация о фильме
- [X] Кнопка добавления/удаления из избранного

**Избранные фильмы:**

- [X] Добавление фильма в избранное из результатов поиска
- [X] Добавление фильма в избранное со страницы деталей
- [X] Удаление фильма из избранного
- [X] Отображение всех избранных фильмов
- [X] Сохранение избранного в localStorage

### Структура данных

```typescript
// Фильм из поиска (краткая информация)
interface MovieSearchResult {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

// Детальная информация о фильме
interface MovieDetails {
  imdbID: string
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  Ratings: { Source: string; Value: string }[]
  Metascore: string
  imdbRating: string
  imdbVotes: string
  Type: string
  DVD: string
  BoxOffice: string
  Production: string
  Website: string
  Response: string
}

// Ответ API при поиске
interface SearchResponse {
  Search: MovieSearchResult[]
  totalResults: string
  Response: string
  Error?: string
}
```

### Отображаемые поля

**В карточке поиска:**

- Постер фильма
- Название
- Год выпуска
- Тип (movie/series/episode)

**На странице деталей:**

- Постер фильма (Poster)
- Название фильма (Title)
- Год выпуска (Year)
- Жанр (Genre)
- Продолжительность (Runtime)
- Режиссер (Director)
- Актеры (Actors)
- Рейтинг IMDb (imdbRating)
- Сюжет (Plot)
- Награды (Awards)

## UI/UX требования

### Состояния загрузки

- [X] Спиннер во время поиска
- [X] Скелетон для карточек фильмов
- [X] Прелоадер на странице деталей

### Обработка ошибок

- [X] Сообщение "Фильмы не найдены"
- [X] Ошибка API (неверный ключ, лимит запросов)
- [X] Ошибка сети

### Адаптивность (опционально)

- [X] Корректное отображение на мобильных устройствах
- [X] Сетка карточек адаптируется к размеру экрана

## Критерии оценки

### Зачет ставится при выполнении:

- [x] Использован Redux Toolkit (createSlice, createAsyncThunk)
- [x] Настроен store с правильной типизацией
- [x] Поиск фильмов работает с отображением результатов
- [x] Добавление/удаление фильмов в избранное
- [x] Базовый роутинг между страницами
- [x] Обработка состояний loading/error
- [x] TypeScript используется корректно
- [x] Нет критических ошибок ESLint

### Отлично ставится при выполнении:

- [x] Всех требований на "зачет"
- [x] Полноценная страница деталей фильма
- [x] Сохранение избранного в localStorage
- [x] Хорошая обработка ошибок с понятными сообщениями
- [x] Качественный UI/UX (прелоадеры, адаптивность)
- [x] Использование селекторов для производных данных
- [x] Дебаунс для поиска (опционально)

## Подсказки по реализации

1. **API ключ**: вынесите в переменную окружения или константу
2. **Дебаунс**: используйте `setTimeout`/`clearTimeout` для оптимизации поиска
3. **localStorage**: синхронизируйте с Redux через middleware. Напишите свою или используйте [готовое решение](https://www.npmjs.com/package/redux-persist)
4. **Обработка ошибок**: создайте универсальный компонент Error
5. **Типизация**: используйте интерфейсы для API ответов

## Дополнительные задачи (необязательно)

- [X] Пагинация результатов поиска
- [X] Фильтрация по типу (movie/series/episode)
- [X] Сортировка результатов
- [X] История поисковых запросов
- [X] Шеринг ссылок на фильмы
- [X] Темная/светлая тема
- [X] Анимации и переходы
- [ ] Оффлайн режим с кешированием
