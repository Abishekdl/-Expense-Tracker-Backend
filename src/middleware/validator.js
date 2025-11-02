const { body, query, validationResult } = require('express-validator');

/**
 * Middleware to check validation results
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

/**
 * Validation rules for user registration
 */
const registerValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  validate,
];

/**
 * Validation rules for user login
 */
const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  validate,
];

/**
 * Validation rules for expense creation/update
 */
const expenseValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('amount')
    .isFloat({ min: 0 })
    .withMessage('Amount must be a positive number'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('date').optional().isISO8601().withMessage('Valid date is required'),
  validate,
];

/**
 * Validation rules for monthly report
 */
const monthlyReportValidation = [
  query('month')
    .isInt({ min: 1, max: 12 })
    .withMessage('Month must be between 1 and 12'),
  query('year')
    .isInt({ min: 2000, max: 2100 })
    .withMessage('Valid year is required'),
  validate,
];

/**
 * Validation rules for category report
 */
const categoryReportValidation = [
  query('category').trim().notEmpty().withMessage('Category is required'),
  validate,
];

module.exports = {
  registerValidation,
  loginValidation,
  expenseValidation,
  monthlyReportValidation,
  categoryReportValidation,
};
