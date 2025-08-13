/**
 * Event routes for CRUD and registrations.
 * Protected by auth; certain actions require organizer role.
 * @module routes/eventRoutes
 */
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const eventController = require('../controllers/eventController');
const { requireOrganizer } = require('../middleware/roleMiddleware');

/** Create event (organizer only) */
router.post('/events', authMiddleware, requireOrganizer, eventController.createEvent);
/** Update event (organizer + owner) */
router.put('/events/:id', authMiddleware, requireOrganizer, eventController.updateEvent);
/** Delete event (organizer + owner) */
router.delete('/events/:id', authMiddleware, requireOrganizer, eventController.deleteEvent);

/** List all events (authenticated) */
router.get('/events', authMiddleware, eventController.listEvents);
/** Get a single event by id (authenticated) */
router.get('/events/:id', authMiddleware, eventController.getEvent);

/** Register current user for event (authenticated) */
router.post('/events/:id/register', authMiddleware, eventController.registerForEvent);
/** List events current user owns or is registered to (authenticated) */
router.get('/me/events', authMiddleware, eventController.listMyRegistrations);

module.exports = router;


