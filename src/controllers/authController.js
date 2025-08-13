/**
 * Authentication controller
 * Handles registration and login using bcrypt and JWT.
 * @module controllers/authController
 */
const bcrypt = require('bcryptjs');
const jwtUtil = require('../utils/jwt');
const { createUser, findUserByEmail } = require('../models/userModel');
const emailUtil = require('../utils/email');

/**
 * Register a new user.
 * Body: { name: string, email: string, password: string, role?: 'organizer'|'attendee' }
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const normalizedRole = role === 'organizer' ? 'organizer' : 'attendee';
    const user = createUser({ name, email, passwordHash, role: normalizedRole });

    try {
      await emailUtil.sendEmail({
        to: email,
        subject: 'Welcome to Virtual Events',
        text: `Hi ${name}, your registration was successful.`,
      });
    } catch (emailErr) {
      console.warn('Email sending failed:', emailErr.message);
    }

    const token = jwtUtil.signToken({ userId: user.id });
    return res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Authenticate user and return JWT.
 * Body: { email: string, password: string }
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwtUtil.signToken({ userId: user.id });
    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};


