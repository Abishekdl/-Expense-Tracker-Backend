const express = require('express');
const router = express.Router();
const {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController');
const { verifyToken } = require('../middleware/authMiddleware');
const { expenseValidation } = require('../middleware/validator');

// All expense routes require authentication
router.use(verifyToken);

router.get('/', getAllExpenses);
router.get('/:id', getExpenseById);
router.post('/', expenseValidation, createExpense);
router.put('/:id', expenseValidation, updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
