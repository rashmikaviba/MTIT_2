const express = require('express');
const { body } = require('express-validator');
const {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
} = require('../controllers/memberController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

/**
 * GET /api/members
 * Returns a list of all members.
 */
router.get('/', getMembers);

/**
 * POST /api/members
 * Creates a new member with validation.
 */
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').notEmpty().withMessage('Phone is required'),
    body('membershipType')
      .isIn(['basic', 'premium', 'vip'])
      .withMessage('Membership type must be basic, premium, or vip'),
    body('joinDate').isISO8601().withMessage('Join date must be a valid date'),
    body('expiryDate').isISO8601().withMessage('Expiry date must be a valid date'),
    body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  ],
  validateRequest,
  createMember
);

/**
 * PUT /api/members/:id
 * Updates an existing member with validation.
 */
router.put(
  '/:id',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
    body('phone').optional().notEmpty().withMessage('Phone cannot be empty'),
    body('membershipType')
      .optional()
      .isIn(['basic', 'premium', 'vip'])
      .withMessage('Membership type must be basic, premium, or vip'),
    body('joinDate').optional().isISO8601().withMessage('Join date must be a valid date'),
    body('expiryDate').optional().isISO8601().withMessage('Expiry date must be a valid date'),
    body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  ],
  validateRequest,
  updateMember
);

/**
 * DELETE /api/members/:id
 * Deletes a member by ID.
 */
router.delete('/:id', deleteMember);

module.exports = router;

