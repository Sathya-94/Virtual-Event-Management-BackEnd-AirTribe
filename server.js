/**
 * Virtual Event Management API
 *
 * Express application wiring routes, middleware, and configuration.
 * Exports the Express app for testability; only starts the HTTP server
 * when executed directly (node server.js).
 */
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

/**
 * The Express application instance.
 * @type {import('express').Express}
 */
const app = express();

// app-level middleware for CORS and JSON body parsing
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./src/routes/authRoutes');
const eventRoutes = require('./src/routes/eventRoutes');

// Basic liveness probe for uptime checks
app.get('/health', (req, res) => {
  return res.json({ status: 'ok' });
});

// Mount at root to match required endpoint shapes
app.use('/', authRoutes);
app.use('/', eventRoutes);

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export app for tests
module.exports = app;


