/**
 * JWT authentication middleware.
 * Extracts Bearer token, verifies it, and assigns payload to req.user.
 * Responds 401 on missing/invalid token.
 * @module middleware/authMiddleware
 */
const jwtUtil = require('../utils/jwt');

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Missing token' });
  try {
    const payload = jwtUtil.verifyToken(token);
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};


