const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware that verifies JWT tokens for protected routes.
 * Allows access only if a valid token is provided in the Authorization header.
 */
const protect = async (req, res, next) => {
  let token;

  try {
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Not authorized, token missing',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({
        success: false,
        data: null,
        message: 'Not authorized, user not found',
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      data: null,
      message: 'Not authorized, token invalid',
    });
  }
};

/**
 * Middleware factory that allows only users with specific roles to access a route.
 * Accepts one or more roles and checks the authenticated user's role against them.
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        data: null,
        message: 'Forbidden, insufficient permissions',
      });
    }
    next();
  };
};

module.exports = { protect, authorizeRoles };

