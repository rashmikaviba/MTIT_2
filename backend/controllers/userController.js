const bcrypt = require('bcryptjs');
const User = require('../models/User');

const SALT_ROUNDS = 10;

/**
 * Retrieves all users from the database (admin only).
 */
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    return res.status(200).json({
      success: true,
      data: users,
      message: 'Users fetched successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Creates a new user with a hashed password (admin only).
 */
const createUser = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'User already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      username,
      password: hashedPassword,
      role,
    });

    const userSafe = {
      id: user._id,
      username: user.username,
      role: user.role,
    };

    return res.status(201).json({
      success: true,
      data: userSafe,
      message: 'User created successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Updates an existing user by ID, hashing password if it is changed (admin only).
 */
const updateUser = async (req, res, next) => {
  try {
    const updates = { ...req.body };

    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, SALT_ROUNDS);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    return res.status(200).json({
      success: true,
      data: user,
      message: 'User updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes a user by ID (admin only).
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    return res.status(200).json({
      success: true,
      data: { id: user._id },
      message: 'User deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};

