const Trainer = require('../models/Trainer');

/**
 * Retrieves all trainers from the database.
 */
const getTrainers = async (req, res, next) => {
  try {
    const trainers = await Trainer.find().populate('assignedMembers');
    return res.status(200).json({
      success: true,
      data: trainers,
      message: 'Trainers fetched successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Creates a new trainer in the database.
 */
const createTrainer = async (req, res, next) => {
  try {
    const trainer = await Trainer.create(req.body);
    return res.status(201).json({
      success: true,
      data: trainer,
      message: 'Trainer created successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Updates an existing trainer by ID.
 */
const updateTrainer = async (req, res, next) => {
  try {
    const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('assignedMembers');

    if (!trainer) {
      res.status(404);
      return next(new Error('Trainer not found'));
    }

    return res.status(200).json({
      success: true,
      data: trainer,
      message: 'Trainer updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes a trainer from the database by ID.
 */
const deleteTrainer = async (req, res, next) => {
  try {
    const trainer = await Trainer.findByIdAndDelete(req.params.id);

    if (!trainer) {
      res.status(404);
      return next(new Error('Trainer not found'));
    }

    return res.status(200).json({
      success: true,
      data: trainer,
      message: 'Trainer deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
};

