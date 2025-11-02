const Expense = require('../models/Expense');

/**
 * Get all expenses for the logged-in user
 */
const getAllExpenses = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    
    // Optional query parameters for filtering and sorting
    const { category, sortBy = 'date', order = 'desc' } = req.query;
    
    const filter = { userId };
    if (category) {
      filter.category = category;
    }

    const expenses = await Expense.find(filter)
      .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
      .lean();

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses.map((exp) => ({
        id: exp._id,
        title: exp.title,
        amount: exp.amount,
        category: exp.category,
        date: exp.date,
      })),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single expense by ID
 */
const getExpenseById = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    const { id } = req.params;

    const expense = await Expense.findOne({ _id: id, userId });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: expense._id,
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        date: expense.date,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new expense
 */
const createExpense = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    const { title, amount, category, date } = req.body;

    const expense = await Expense.create({
      userId,
      title,
      amount,
      category,
      date: date || new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      id: expense._id,
      data: {
        id: expense._id,
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        date: expense.date,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update an expense
 */
const updateExpense = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    const { id } = req.params;
    const { title, amount, category, date } = req.body;

    const expense = await Expense.findOneAndUpdate(
      { _id: id, userId },
      { title, amount, category, date },
      { new: true, runValidators: true }
    );

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: {
        id: expense._id,
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        date: expense.date,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete an expense
 */
const deleteExpense = async (req, res, next) => {
  try {
    const userId = req.user.uid;
    const { id } = req.params;

    const expense = await Expense.findOneAndDelete({ _id: id, userId });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};
