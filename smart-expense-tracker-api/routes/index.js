// routes/index.js
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /:
 *   get:
 *     summary: API root
 *     description: Returns basic information about the Smart Expense Tracker API.
 *     responses:
 *       200:
 *         description: API info
 */
router.get('/', (req, res) => {
  res.json({
    name: 'Smart Expense Tracker API',
    version: '1.0.0',
    docs: '/api-docs'
  });
});

module.exports = router;
