const Member = require('../models/Member');

/**
 * Retrieves all members from the database.
 */
const getMembers = async (req, res, next) => {
  try {
    const members = await Member.find();
    return res.status(200).json({
      success: true,
      data: members,
      message: 'Members fetched successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Creates a new member in the database.
 */
const createMember = async (req, res, next) => {
  try {
    const member = await Member.create(req.body);
    return res.status(201).json({
      success: true,
      data: member,
      message: 'Member created successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Updates an existing member by ID.
 */
const updateMember = async (req, res, next) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!member) {
      res.status(404);
      return next(new Error('Member not found'));
    }

    return res.status(200).json({
      success: true,
      data: member,
      message: 'Member updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes a member from the database by ID.
 */
const deleteMember = async (req, res, next) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      res.status(404);
      return next(new Error('Member not found'));
    }

    return res.status(200).json({
      success: true,
      data: member,
      message: 'Member deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
};

