const express = require('express');
const { body } = require('express-validator');
const {
  getTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} = require('../controllers/trainerController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

/**
 * GET /api/trainers
 * Returns a list of all trainers.
 */
router.get('/', getTrainers);

/**
 * POST /api/trainers
 * Creates a new trainer with validation.
 */
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('specialization').notEmpty().withMessage('Specialization is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('assignedMembers')
      .optional()
      .isArray()
      .withMessage('Assigned members must be an array of member IDs'),
  ],
  validateRequest,
  createTrainer
);

/**
 * PUT /api/trainers/:id
 * Updates an existing trainer with validation.
 */
router.put(
  '/:id',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('specialization').optional().notEmpty().withMessage('Specialization cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
    body('assignedMembers')
      .optional()
      .isArray()
      .withMessage('Assigned members must be an array of member IDs'),
  ],
  validateRequest,
  updateTrainer
);

/**
 * DELETE /api/trainers/:id
 * Deletes a trainer by ID.
 */
router.delete('/:id', deleteTrainer);

module.exports = router;

