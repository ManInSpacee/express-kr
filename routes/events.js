const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/eventsController');

// GET /api/events - Получить все события (с query-параметрами)
router.get('/', getAllEvents);

// GET /api/events/:id - Получить событие по ID (req.params)
router.get('/:id', getEventById);

// POST /api/events - Создать новое событие
router.post('/', createEvent);

// PUT /api/events/:id - Обновить событие (req.params)
router.put('/:id', updateEvent);

// DELETE /api/events/:id - Удалить событие (req.params)
router.delete('/:id', deleteEvent);

module.exports = router;

