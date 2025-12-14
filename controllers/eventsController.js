// In-memory хранилище событий (в реальном приложении использовалась бы БД)
let events = [
  {
    id: 1,
    title: 'Запуск нового проекта',
    description: 'Начало разработки Express-приложения',
    date: '2024-01-15',
    category: 'Разработка',
    author: 'Admin'
  },
  {
    id: 2,
    title: 'Встреча команды',
    description: 'Планирование спринта',
    date: '2024-01-16',
    category: 'Встреча',
    author: 'Team Lead'
  },
  {
    id: 3,
    title: 'Релиз версии 1.0',
    description: 'Публикация первой версии продукта',
    date: '2024-01-20',
    category: 'Релиз',
    author: 'Product Manager'
  }
];

let nextId = 4;

// GET /api/events - Получить все события (с поддержкой query-параметров)
const getAllEvents = (req, res) => {
  let filteredEvents = [...events];
  
  // Фильтрация по категории (query-параметр)
  if (req.query.category) {
    filteredEvents = filteredEvents.filter(
      event => event.category.toLowerCase() === req.query.category.toLowerCase()
    );
  }
  
  // Фильтрация по автору (query-параметр)
  if (req.query.author) {
    filteredEvents = filteredEvents.filter(
      event => event.author.toLowerCase().includes(req.query.author.toLowerCase())
    );
  }
  
  // Поиск по названию (query-параметр)
  if (req.query.search) {
    const searchTerm = req.query.search.toLowerCase();
    filteredEvents = filteredEvents.filter(
      event => 
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm)
    );
  }
  
  // Сортировка (query-параметр)
  if (req.query.sort) {
    const sortBy = req.query.sort;
    if (sortBy === 'date') {
      filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'title') {
      filteredEvents.sort((a, b) => a.title.localeCompare(b.title));
    }
  }
  
  // Лимит количества результатов (query-параметр)
  const limit = parseInt(req.query.limit) || filteredEvents.length;
  filteredEvents = filteredEvents.slice(0, limit);
  
  res.json({
    success: true,
    count: filteredEvents.length,
    events: filteredEvents
  });
};

// GET /api/events/:id - Получить событие по ID (req.params)
const getEventById = (req, res) => {
  const id = parseInt(req.params.id);
  const event = events.find(e => e.id === id);
  
  if (!event) {
    return res.status(404).json({
      success: false,
      error: 'Событие не найдено'
    });
  }
  
  res.json({
    success: true,
    event: event
  });
};

// POST /api/events - Создать новое событие
const createEvent = (req, res) => {
  const { title, description, date, category, author } = req.body;
  
  // Валидация обязательных полей
  if (!title || !description || !date || !category || !author) {
    return res.status(400).json({
      success: false,
      error: 'Все поля обязательны для заполнения'
    });
  }
  
  const newEvent = {
    id: nextId++,
    title,
    description,
    date,
    category,
    author,
    createdAt: new Date().toISOString()
  };
  
  events.push(newEvent);
  
  res.status(201).json({
    success: true,
    message: 'Событие успешно создано',
    event: newEvent
  });
};

// PUT /api/events/:id - Обновить событие (req.params)
const updateEvent = (req, res) => {
  const id = parseInt(req.params.id);
  const eventIndex = events.findIndex(e => e.id === id);
  
  if (eventIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Событие не найдено'
    });
  }
  
  const { title, description, date, category, author } = req.body;
  
  // Обновляем только переданные поля
  if (title) events[eventIndex].title = title;
  if (description) events[eventIndex].description = description;
  if (date) events[eventIndex].date = date;
  if (category) events[eventIndex].category = category;
  if (author) events[eventIndex].author = author;
  events[eventIndex].updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'Событие успешно обновлено',
    event: events[eventIndex]
  });
};

// DELETE /api/events/:id - Удалить событие (req.params)
const deleteEvent = (req, res) => {
  const id = parseInt(req.params.id);
  const eventIndex = events.findIndex(e => e.id === id);
  
  if (eventIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Событие не найдено'
    });
  }
  
  const deletedEvent = events.splice(eventIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'Событие успешно удалено',
    event: deletedEvent
  });
};

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
};

