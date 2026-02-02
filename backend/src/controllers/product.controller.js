// ===========================================
// Product Controller
// ===========================================

const Product = require('../models/Product');
const logger = require('../config/logger');
const { cacheGet, cacheSet, cacheDelete } = require('../config/redis');

// Get all products with filtering and pagination
exports.getAllProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    // Build query
    const query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Build sort
    const sort = { [sortBy]: order === 'asc' ? 1 : -1 };

    // Try cache
    const cacheKey = `products:${JSON.stringify({ ...req.query })}`;
    const cached = await cacheGet(cacheKey);
    if (cached) {
      return res.status(200).json({
        status: 'success',
        cached: true,
        ...cached,
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [products, total] = await Promise.all([
      Product.find(query)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('createdBy', 'name email'),
      Product.countDocuments(query),
    ]);

    const response = {
      data: products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    };

    // Cache for 2 minutes
    await cacheSet(cacheKey, response, 120);

    res.status(200).json({
      status: 'success',
      cached: false,
      ...response,
    });
  } catch (error) {
    next(error);
  }
};

// Get product by ID
exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Try cache
    const cacheKey = `product:${id}`;
    const cached = await cacheGet(cacheKey);
    if (cached) {
      return res.status(200).json({
        status: 'success',
        cached: true,
        data: cached,
      });
    }

    const product = await Product.findById(id).populate('createdBy', 'name email');
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
    }

    // Cache for 5 minutes
    await cacheSet(cacheKey, product.toJSON(), 300);

    res.status(200).json({
      status: 'success',
      cached: false,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// Create product
exports.createProduct = async (req, res, next) => {
  try {
    const productData = {
      ...req.body,
      createdBy: req.user.userId,
    };

    const product = await Product.create(productData);

    logger.info(`Product created: ${product.name}`);

    res.status(201).json({
      status: 'success',
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// Update product
exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
    }

    // Check ownership (or admin)
    if (product.createdBy.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this product',
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    // Invalidate cache
    await cacheDelete(`product:${id}`);

    logger.info(`Product updated: ${updatedProduct.name}`);

    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// Delete product
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
    }

    // Invalidate cache
    await cacheDelete(`product:${id}`);

    logger.info(`Product deleted: ${product.name}`);

    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
