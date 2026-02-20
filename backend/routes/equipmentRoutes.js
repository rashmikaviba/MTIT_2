const express = require('express');
const { body } = require('express-validator');
const {
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} = require('../controllers/equipmentController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

/**
 * GET /api/equipment
 * Returns a list of all equipment items.
 */
router.get('/', getEquipment);

/**
 * POST /api/equipment
 * Creates a new equipment item with validation.
 */
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('purchaseDate').isISO8601().withMessage('Purchase date must be a valid date'),
    body('condition')
      .isIn(['good', 'fair', 'poor'])
      .withMessage('Condition must be good, fair, or poor'),
    body('maintenanceDue').isISO8601().withMessage('Maintenance due date must be a valid date'),
  ],
  validateRequest,
  createEquipment
);

/**
 * PUT /api/equipment/:id
 * Updates an existing equipment item with validation.
 */
router.put(
  '/:id',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('category').optional().notEmpty().withMessage('Category cannot be empty'),
    body('purchaseDate')
      .optional()
      .isISO8601()
      .withMessage('Purchase date must be a valid date'),
    body('condition')
      .optional()
      .isIn(['good', 'fair', 'poor'])
      .withMessage('Condition must be good, fair, or poor'),
    body('maintenanceDue')
      .optional()
      .isISO8601()
      .withMessage('Maintenance due date must be a valid date'),
  ],
  validateRequest,
  updateEquipment
);

/**
 * DELETE /api/equipment/:id
 * Deletes an equipment item by ID.
 */
router.delete('/:id', deleteEquipment);

module.exports = router;

