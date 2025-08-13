/**
 * Role-based access control helpers.
 * @module middleware/roleMiddleware
 */
const { findUserById } = require('../models/userModel');

/** Ensure current user has organizer role */
function requireOrganizer(req, res, next) {
  const userId = req.user && req.user.userId;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });
  const user = findUserById(userId);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  if (user.role !== 'organizer') return res.status(403).json({ message: 'Organizer role required' });
  return next();
}

module.exports = { requireOrganizer };


