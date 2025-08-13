/**
 * In-memory event store.
 * Handles creation, updates, deletion, queries, and registrations.
 * @module models/eventModel
 */
let events = [];
let nextEventId = 1;

/**
 * Create a new event and store it in memory.
 * @param {{ownerId:number,title:string,description:string,date:string,time:string}} param0
 * @returns {object}
 */
function createEvent({ ownerId, title, description, date, time }) {
  const event = {
    id: nextEventId++,
    ownerId,
    title,
    description,
    date,
    time,
    participants: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  events.push(event);
  return event;
}

/**
 * Update an event by id with allowed fields.
 * @param {number} id
 * @param {{title?:string,description?:string,date?:string,time?:string}} update
 * @returns {object|null}
 */
function updateEventById(id, update) {
  const event = events.find((e) => e.id === id);
  if (!event) return null;
  const allowed = ['title', 'description', 'date', 'time'];
  for (const key of allowed) {
    if (update[key] !== undefined) {
      event[key] = update[key];
    }
  }
  event.updatedAt = new Date().toISOString();
  return event;
}

/**
 * Permanently remove event from store.
 * @param {number} id
 */
function deleteEventById(id) {
  events = events.filter((e) => e.id !== id);
}

/**
 * Get a single event by id.
 * @param {number} id
 * @returns {object|undefined}
 */
function getEventById(id) {
  return events.find((e) => e.id === id);
}

/**
 * List all events.
 * @returns {object[]}
 */
function listAllEvents() {
  return events;
}

/**
 * Register a user for an event; idempotent.
 * @param {number} eventId
 * @param {number} userId
 * @returns {object|null}
 */
function registerUserForEvent(eventId, userId) {
  const event = getEventById(eventId);
  if (!event) return null;
  if (!event.participants.includes(userId)) {
    event.participants.push(userId);
    event.updatedAt = new Date().toISOString();
  }
  return event;
}

/**
 * List events a user owns or is registered for.
 * @param {number} userId
 * @returns {object[]}
 */
function listEventsForUser(userId) {
  return events.filter((e) => e.participants.includes(userId) || e.ownerId === userId);
}

module.exports = {
  createEvent,
  updateEventById,
  deleteEventById,
  getEventById,
  listAllEvents,
  registerUserForEvent,
  listEventsForUser,
  _data: events,
};


