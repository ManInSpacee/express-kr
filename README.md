# Express-приложение: Лента событий

Полноценное Express-приложение для управления лентой событий с REST API и веб-интерфейсом.

## 📋 Описание

Приложение предоставляет API для управления событиями (создание, чтение, обновление, удаление) с поддержкой фильтрации, поиска и сортировки. Включает веб-интерфейс для удобной работы с событиями.

## 🚀 Возможности

- ✅ Базовый Express-сервер
- ✅ REST API с маршрутами GET, POST, PUT, DELETE
- ✅ Работа с параметрами (`req.params`) и query-параметрами (`req.query`)
- ✅ Обработка JSON и URL-encoded данных
- ✅ Собственный middleware для логирования запросов
- ✅ Раздача статических файлов
- ✅ Модульная структура (routes + controllers)
- ✅ Веб-интерфейс для управления событиями

## 📁 Структура проекта

```
express-kr/
├── server.js                 # Главный файл сервера
├── package.json              # Зависимости проекта
├── routes/
│   └── events.js            # Маршруты для событий
├── controllers/
│   └── eventsController.js  # Логика обработки запросов
├── middleware/
│   └── logger.js            # Собственный middleware для логирования
└── public/
    ├── index.html           # Главная страница
    ├── styles.css           # Стили
    └── script.js            # Клиентский JavaScript
```

## 🛠️ Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск сервера

```bash
npm start
```

Или с автоматической перезагрузкой (требуется nodemon):

```bash
npm run dev
```

Сервер будет доступен по адресу: `http://localhost:3000`

## 📡 API Endpoints

### GET `/api/events`
Получить все события с поддержкой фильтрации и сортировки.

**Query-параметры:**
- `category` - фильтр по категории
- `author` - фильтр по автору
- `search` - поиск по названию или описанию
- `sort` - сортировка (`date` или `title`)
- `limit` - ограничение количества результатов

**Примеры:**
```bash
GET /api/events
GET /api/events?category=Разработка
GET /api/events?search=проект&sort=date&limit=5
```

**Ответ:**
```json
{
  "success": true,
  "count": 3,
  "events": [...]
}
```

### GET `/api/events/:id`
Получить событие по ID.

**Пример:**
```bash
GET /api/events/1
```

**Ответ:**
```json
{
  "success": true,
  "event": {
    "id": 1,
    "title": "Запуск нового проекта",
    "description": "...",
    "date": "2024-01-15",
    "category": "Разработка",
    "author": "Admin"
  }
}
```

### POST `/api/events`
Создать новое событие.

**Тело запроса (JSON):**
```json
{
  "title": "Название события",
  "description": "Описание события",
  "date": "2024-01-20",
  "category": "Категория",
  "author": "Автор"
}
```

**Ответ:**
```json
{
  "success": true,
  "message": "Событие успешно создано",
  "event": {...}
}
```

### PUT `/api/events/:id`
Обновить существующее событие.

**Пример:**
```bash
PUT /api/events/1
Content-Type: application/json

{
  "title": "Обновленное название",
  "description": "Обновленное описание"
}
```

### DELETE `/api/events/:id`
Удалить событие.

**Пример:**
```bash
DELETE /api/events/1
```

## 🎨 Веб-интерфейс

Приложение включает полноценный веб-интерфейс, доступный по адресу `http://localhost:3000`, который позволяет:

- Просматривать все события
- Создавать новые события
- Редактировать существующие события
- Удалять события
- Фильтровать события по категории, автору
- Искать события по названию или описанию
- Сортировать события по дате или названию
- Ограничивать количество отображаемых результатов

## 🔧 Технические детали

### Middleware

**Логгер запросов** (`middleware/logger.js`):
- Логирует все входящие запросы с временными метками
- Отслеживает время выполнения запросов
- Выводит информацию о методе, URL, IP-адресе и статусе ответа

### Обработка данных

- **express.json()** - для парсинга JSON-тела запросов
- **express.urlencoded()** - для парсинга URL-encoded данных
- **express.static()** - для раздачи статических файлов из папки `public`

### Структура данных события

```javascript
{
  id: Number,
  title: String,
  description: String,
  date: String (YYYY-MM-DD),
  category: String,
  author: String,
  createdAt: String (ISO 8601), // автоматически
  updatedAt: String (ISO 8601)   // при обновлении
}
```

## 📝 Примеры использования

### Создание события через cURL

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Новое событие",
    "description": "Описание события",
    "date": "2024-01-25",
    "category": "Встреча",
    "author": "Иван Иванов"
  }'
```

### Получение событий с фильтрацией

```bash
curl "http://localhost:3000/api/events?category=Разработка&sort=date&limit=3"
```

### Обновление события

```bash
curl -X PUT http://localhost:3000/api/events/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Обновленное название"}'
```

### Удаление события

```bash
curl -X DELETE http://localhost:3000/api/events/1
```
