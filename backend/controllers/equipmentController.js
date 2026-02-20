const Equipment = require('../models/Equipment');

/**
 * Retrieves all equipment items from the database.
 */
const getEquipment = async (req, res, next) => {
  try {
    const equipment = await Equipment.find();
    return res.status(200).json({
      success: true,
      data: equipment,
      message: 'Equipment fetched successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Creates a new equipment item in the database.
 */
const createEquipment = async (req, res, next) => {
  try {
    const equipment = await Equipment.create(req.body);
    return res.status(201).json({
      success: true,
      data: equipment,
      message: 'Equipment created successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Updates an existing equipment item by ID.
 */
const updateEquipment = async (req, res, next) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!equipment) {
      res.status(404);
      return next(new Error('Equipment not found'));
    }

    return res.status(200).json({
      success: true,
      data: equipment,
      message: 'Equipment updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes an equipment item from the database by ID.
 */
const deleteEquipment = async (req, res, next) => {
  try {
    const equipment = await Equipment.findByIdAndDelete(req.params.id);

    if (!equipment) {
      res.status(404);
      return next(new Error('Equipment not found'));
    }

    return res.status(200).json({
      success: true,
      data: equipment,
      message: 'Equipment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
};

