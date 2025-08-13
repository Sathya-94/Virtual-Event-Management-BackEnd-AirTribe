/**
 * Auth routes: registration and login.
 * @module routes/authRoutes
 */
const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

/** POST /register - Create a new user account */
router.post('/register', authController.register);
/** POST /login - Authenticate and receive JWT */
router.post('/login', authController.login);

module.exports = router;


