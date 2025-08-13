/**
 * Event controller
 * Business logic for creating, updating, deleting, listing events
 * and managing registrations.
 * @module controllers/eventController
 */
const {
  createEvent,
  updateEventById,
  deleteEventById,
  getEventById,
  listAllEvents,
  registerUserForEvent,
  listEventsForUser,
} = require('../models/eventModel');

/** Create new event for current organizer */
exports.createEvent = async (req, res) => {
  const { title, description, date, time } = req.body;
  if (!title || !date || !time) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  const ownerId = req.user.userId;
  const event = createEvent({ ownerId, title, description: description || '', date, time });
  return res.status(201).json(event);
};

/** Update existing event; owner-only */
exports.updateEvent = async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const event = getEventById(id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (event.ownerId !== req.user.userId) return res.status(403).json({ message: 'Forbidden' });

  const updated = updateEventById(id, req.body);
  return res.json(updated);
};

/** Delete event; owner-only */
exports.deleteEvent = async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const event = getEventById(id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (event.ownerId !== req.user.userId) return res.status(403).json({ message: 'Forbidden' });

  deleteEventById(id);
  return res.status(204).send();
};

/** List all events */
exports.listEvents = (req, res) => {
  return res.json(listAllEvents());
};

/** Get a single event */
exports.getEvent = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const event = getEventById(id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  return res.json(event);
};

/** Register current user for an event */
exports.registerForEvent = async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const event = getEventById(id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  const userId = req.user.userId;
  const updated = registerUserForEvent(id, userId);
  return res.json(updated);
};

/** List events the current user owns or is registered to */
exports.listMyRegistrations = (req, res) => {
  const userId = req.user.userId;
  return res.json(listEventsForUser(userId));
};


