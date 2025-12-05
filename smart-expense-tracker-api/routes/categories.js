// routes/categories.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const Category = require('../models/Category');
const { protect } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Manage expense categories
 */

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Add a new category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  '/',
  protect,
  [body('name').notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, description } = req.body;
      const existing = await Category.findOne({ name });
      if (existing) {
        return res.status(400).json({ message: 'Category already exists' });
      }

      const category = await Category.create({ name, description });
      res.status(201).json(category);
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  }
);

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 */
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
