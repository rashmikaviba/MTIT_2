const { validationResult } = require('express-validator');

/**
 * Middleware that checks the results of express-validator validations
 * and returns a 400 response with error details if validation fails.
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      data: errors.array(),
      message: 'Validation error',
    });
  }

  next();
};

module.exports = validateRequest;

