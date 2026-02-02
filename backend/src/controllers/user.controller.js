// ===========================================
// User Controller
// ===========================================

const User = require('../models/User');
const logger = require('../config/logger');
const { cacheGet, cacheSet, cacheDelete } = require('../config/redis');

// Get all users (Admin only)
exports.getAllUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Try to get from cache
    const cacheKey = `users:page:${page}:limit:${limit}`;
    const cached = await cacheGet(cacheKey);
    if (cached) {
      return res.status(200).json({
        status: 'success',
        cached: true,
        ...cached,
      });
    }

    const [users, total] = await Promise.all([
      User.find({})
        .select('-password -refreshToken')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(),
    ]);

    const response = {
      data: users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };

    // Cache for 5 minutes
    await cacheSet(cacheKey, response, 300);

    res.status(200).json({
      status: 'success',
      cached: false,
      ...response,
    });
  } catch (error) {
    next(error);
  }
};

// Get user by ID
exports.getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Try cache first
    const cacheKey = `user:${id}`;
    const cached = await cacheGet(cacheKey);
    if (cached) {
      return res.status(200).json({
        status: 'success',
        cached: true,
        data: cached,
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    // Cache for 10 minutes
    await cacheSet(cacheKey, user.toJSON(), 600);

    res.status(200).json({
      status: 'success',
      cached: false,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Update user
exports.updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check authorization (user can only update own profile, or admin)
    if (req.user.userId !== id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this user',
      });
    }

    // Don't allow password update through this endpoint
    delete updates.password;
    delete updates.role; // Only admin can change role

    const user = await User.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    // Invalidate cache
    await cacheDelete(`user:${id}`);

    logger.info(`User updated: ${user.email}`);

    res.status(200).json({
      status: 'success',
      message: 'User updated successfully',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Delete user (Admin only)
exports.deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Prevent self-deletion
    if (req.user.userId === id) {
      return res.status(400).json({
        status: 'error',
        message: 'Cannot delete your own account',
      });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    // Invalidate cache
    await cacheDelete(`user:${id}`);

    logger.info(`User deleted: ${user.email}`);

    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
