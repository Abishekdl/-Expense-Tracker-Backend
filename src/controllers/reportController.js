const Expense = require('../models/Expense');

/**
 * Get monthly expense report with total and category-wise breakdown
 */
const getMonthlyReport = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    const { month, year } = req.query;

    // Create date range for the specified month
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    // Aggregation pipeline for monthly report
    const report = await Expense.aggregate([
      {
        $match: {
          userId,
          date: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
      {
        $sort: { total: -1 },
      },
    ]);

    // Calculate total and format categories
    const categories = {};
    let total = 0;

    report.forEach((item) => {
      categories[item._id] = item.total;
      total += item.total;
    });

    res.status(200).json({
      success: true,
      month: parseInt(month),
      year: parseInt(year),
      total,
      categories,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get expenses filtered by category
 */
const getCategoryReport = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    const { category } = req.query;

    const expenses = await Expense.find({ userId, category })
      .sort({ date: -1 })
      .select('_id title amount date')
      .lean();

    res.status(200).json({
      success: true,
      category,
      count: expenses.length,
      data: expenses.map((exp) => ({
        id: exp._id,
        title: exp.title,
        amount: exp.amount,
        date: exp.date,
      })),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMonthlyReport,
  getCategoryReport,
};
