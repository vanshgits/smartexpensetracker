// routes/dashboard.js
const express = require('express');
const Expense = require('../models/Expense');
const { protect } = require('../middleware/auth');
const mongoose = require('mongoose');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Expense summaries
 */

/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     summary: Get monthly totals and category breakdown
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         schema:
 *           type: integer
 *         description: Month (1-12)
 *       - in: query
 *         name: year
 *         required: true
 *         schema:
 *           type: integer
 *         description: Full year (e.g., 2025)
 */
router.get('/summary', protect, async (req, res) => {
  try {
    const month = parseInt(req.query.month, 10);
    const year = parseInt(req.query.year, 10);

    if (!month || !year) {
      return res
        .status(400)
        .json({ message: 'month and year query params are required' });
    }

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59, 999);

    const pipeline = [
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id),
          date: { $gte: start, $lte: end }
        }
      },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' }
        }
      }
    ];

    const categoryTotals = await Expense.aggregate(pipeline);

    const totalMonthly = categoryTotals.reduce(
      (sum, c) => sum + c.totalAmount,
      0
    );

    res.json({
      month,
      year,
      totalMonthly,
      categories: categoryTotals.map((c) => ({
        category: c._id,
        total: c.totalAmount
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /dashboard/history:
 *   get:
 *     summary: Get total spending for selected month plus previous months
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         schema:
 *           type: integer
 *         description: Selected month (1-12)
 *       - in: query
 *         name: year
 *         required: true
 *         schema:
 *           type: integer
 *         description: Selected year
 *       - in: query
 *         name: count
 *         required: false
 *         schema:
 *           type: integer
 *         description: Number of months to include (default 4)
 */
router.get('/history', protect, async (req, res) => {
  try {
    let month = parseInt(req.query.month, 10);
    let year = parseInt(req.query.year, 10);
    let count = parseInt(req.query.count, 10) || 4;

    if (!month || !year) {
      return res
        .status(400)
        .json({ message: 'month and year query params are required' });
    }

    if (count < 1) count = 1;
    if (count > 12) count = 12;

    // Build date range from oldest month to selected month
    const selectedEnd = new Date(year, month, 0, 23, 59, 59, 999);
    const oldest = new Date(year, month - count, 1); // a bit earlier than needed

    const pipeline = [
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id),
          date: { $gte: oldest, $lte: selectedEnd }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          totalAmount: { $sum: '$amount' }
        }
      },
      {
        $sort: {
          '_id.year': 1,
          '_id.month': 1
        }
      }
    ];

    const grouped = await Expense.aggregate(pipeline);

    // Build final list for the last `count` months ending at (month, year)
    const result = [];
    let curMonth = month;
    let curYear = year;

    for (let i = count - 1; i >= 0; i--) {
      const m = curMonth - i;
      // Adjust year when month goes below 1 or above 12
      let yearOffset = 0;
      let realMonth = m;
      let realYear = curYear;

      while (realMonth <= 0) {
        realMonth += 12;
        yearOffset -= 1;
      }
      realYear = curYear + yearOffset;

      const entry =
        grouped.find(
          (g) =>
            g._id.year === realYear && g._id.month === realMonth
        ) || null;

      result.push({
        year: realYear,
        month: realMonth,
        totalMonthly: entry ? entry.totalAmount : 0
      });
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
