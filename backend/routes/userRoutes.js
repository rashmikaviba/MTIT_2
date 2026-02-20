const express = require('express');
const { body } = require('express-validator');
const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const validateRequest = require('../middleware/validateRequest');
const { authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * GET /api/users
 * Returns a list of all users (admin only).
 */
router.get('/', authorizeRoles('admin'), getUsers);

/**
 * POST /api/users
 * Creates a new user with validation (admin only).
 */
router.post(
  '/',
  authorizeRoles('admin'),
  [
    body('username').notEmpty().withMessage('Username is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('role')
      .isIn(['admin', 'member'])
      .withMessage('Role must be either admin or member'),
  ],
  validateRequest,
  createUser
);

/**
 * PUT /api/users/:id
 * Updates an existing user with validation (admin only).
 */
router.put(
  '/:id',
  authorizeRoles('admin'),
  [
    body('username').optional().notEmpty().withMessage('Username cannot be empty'),
    body('password')
      .optional()
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('role')
      .optional()
      .isIn(['admin', 'member'])
      .withMessage('Role must be either admin or member'),
  ],
  validateRequest,
  updateUser
);

/**
 * DELETE /api/users/:id
 * Deletes a user by ID (admin only).
 */
router.delete('/:id', authorizeRoles('admin'), deleteUser);

module.exports = router;

