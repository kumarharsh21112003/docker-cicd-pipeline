// ===========================================
// Authentication Middleware
// ===========================================

const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Authenticate user via JWT
exports.authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: 'error',
        message: 'Access token required',
      });
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          status: 'error',
          message: 'Token expired',
          code: 'TOKEN_EXPIRED',
        });
      }
      return res.status(401).json({
        status: 'error',
        message: 'Invalid token',
      });
    }
  } catch (error) {
    logger.error('Auth middleware error:', error);
    next(error);
  }
};

// Authorize by role
exports.authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      // Get user role from database for accuracy
      const User = require('../models/User');
      const user = await User.findById(req.user.userId);

      if (!user) {
        return res.status(404).json({
          status: 'error',
          message: 'User not found',
        });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({
          status: 'error',
          message: 'Insufficient permissions',
        });
      }

      // Attach role to user object
      req.user.role = user.role;
      next();
    } catch (error) {
      next(error);
    }
  };
};

// Optional authentication (doesn't fail if no token)
exports.optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
      } catch (error) {
        // Token invalid but continue without auth
      }
    }
    
    next();
  } catch (error) {
    next(error);
  }
};
