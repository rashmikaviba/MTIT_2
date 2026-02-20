/**
 * Centralized error handling middleware that formats all errors
 * into a consistent JSON response structure.
 */
const errorHandler = (err, req, res, next) => {
  // Default to 500 if no explicit status code was set
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    data: null,
    message: err.message || 'Server Error',
  });
};

module.exports = errorHandler;

