const Product = require('../models/Product');
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

// @desc    Get all products with filtering, sorting, and pagination
// @route   GET /api/admin/products
// @access  Private/Admin
exports.getProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      subcategory,
      status,
      stock,
      featured,
      bestSeller,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    const query = { isDeleted: false };

    // Search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
        { certificationNumber: { $regex: search, $options: 'i' } }
      ];
    }

    // Filters
    if (category) query.category = category;
    if (subcategory) query.subcategory = subcategory;
    if (status) query.status = status;
    if (featured !== undefined) query.isFeatured = featured === 'true';
    if (bestSeller !== undefined) query.isBestSeller = bestSeller === 'true';
    
    // Stock filter
    if (stock === 'out_of_stock') {
      query.stockQuantity = 0;
    } else if (stock === 'low_stock') {
      query.stockQuantity = { $gt: 0, $lte: 5 };
    } else if (stock === 'in_stock') {
      query.stockQuantity = { $gt: 5 };
    }

    // Price range
    if (minPrice || maxPrice) {
      query.salePrice = {};
      if (minPrice) query.salePrice.$gte = parseFloat(minPrice);
      if (maxPrice) query.salePrice.$lte = parseFloat(maxPrice);
    }

    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug')
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(query)
    ]);

    res.json({
      products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single product
// @route   GET /api/admin/products/:id
// @access  Private/Admin
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isDeleted: false })
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug')
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new product
// @route   POST /api/admin/products
// @access  Private/Admin
exports.createProduct = async (req, res) => {
  try {
    const productData = req.body;
    productData.createdBy = req.user.id;

    // Check if SKU already exists
    const existingProduct = await Product.findOne({ sku: productData.sku });
    if (existingProduct) {
      return res.status(400).json({ message: 'SKU already exists' });
    }

    // Check if slug already exists
    if (productData.slug) {
      const existingSlug = await Product.findOne({ slug: productData.slug });
      if (existingSlug) {
        return res.status(400).json({ message: 'Slug already exists' });
      }
    }

    const product = await Product.create(productData);
    await product.populate('category', 'name slug');
    await product.populate('subcategory', 'name slug');

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update product
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isDeleted: false });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if SKU already exists (excluding current product)
    if (req.body.sku && req.body.sku !== product.sku) {
      const existingProduct = await Product.findOne({ sku: req.body.sku });
      if (existingProduct) {
        return res.status(400).json({ message: 'SKU already exists' });
      }
    }

    // Check if slug already exists (excluding current product)
    if (req.body.slug && req.body.slug !== product.slug) {
      const existingSlug = await Product.findOne({ slug: req.body.slug });
      if (existingSlug) {
        return res.status(400).json({ message: 'Slug already exists' });
      }
    }

    req.body.updatedBy = req.user.id;
    Object.assign(product, req.body);
    await product.save();
    await product.populate('category', 'name slug');
    await product.populate('subcategory', 'name slug');

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete product (soft delete)
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res) => {
  try {
    const { permanent } = req.query;
    const product = await Product.findOne({ _id: req.params.id });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (permanent === 'true') {
      // Permanent delete
      await Product.findByIdAndDelete(req.params.id);
      res.json({ message: 'Product permanently deleted' });
    } else {
      // Soft delete
      product.isDeleted = true;
      product.deletedAt = new Date();
      await product.save();
      res.json({ message: 'Product deleted successfully' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Bulk actions on products
// @route   POST /api/admin/products/bulk
// @access  Private/Admin
exports.bulkActions = async (req, res) => {
  try {
    const { productIds, action, data } = req.body;

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ message: 'No products selected' });
    }

    let result;

    switch (action) {
      case 'delete':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { isDeleted: true, deletedAt: new Date() }
        );
        break;
      case 'activate':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { status: 'active' }
        );
        break;
      case 'deactivate':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { status: 'draft' }
        );
        break;
      case 'changeCategory':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { category: data.category }
        );
        break;
      case 'markFeatured':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { isFeatured: true }
        );
        break;
      case 'unmarkFeatured':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { isFeatured: false }
        );
        break;
      default:
        return res.status(400).json({ message: 'Invalid action' });
    }

    res.json({
      message: `Bulk action completed successfully`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get product analytics
// @route   GET /api/admin/products/analytics
// @access  Private/Admin
exports.getProductAnalytics = async (req, res) => {
  try {
    const [
      totalProducts,
      activeProducts,
      outOfStockProducts,
      featuredProducts,
      bestSellers,
      lowStockProducts,
      productsByCategory,
      stockReport
    ] = await Promise.all([
      Product.countDocuments({ isDeleted: false }),
      Product.countDocuments({ isDeleted: false, status: 'active' }),
      Product.countDocuments({ isDeleted: false, stockQuantity: 0 }),
      Product.countDocuments({ isDeleted: false, isFeatured: true }),
      Product.countDocuments({ isDeleted: false, isBestSeller: true }),
      Product.countDocuments({ isDeleted: false, stockQuantity: { $gt: 0, $lte: 5 } }),
      Product.aggregate([
        { $match: { isDeleted: false } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'category' } },
        { $unwind: '$category' },
        { $project: { name: '$category.name', count: 1 } }
      ]),
      Product.aggregate([
        { $match: { isDeleted: false } },
        {
          $group: {
            _id: null,
            totalStock: { $sum: '$stockQuantity' },
            avgPrice: { $avg: '$salePrice' },
            totalValue: { $sum: { $multiply: ['$stockQuantity', '$salePrice'] } }
          }
        }
      ])
    ]);

    // Monthly products added
    const monthlyProducts = await Product.aggregate([
      {
        $match: {
          isDeleted: false,
          createdAt: {
            $gte: new Date(new Date().setMonth(new Date().getMonth() - 12))
          }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      totalProducts,
      activeProducts,
      outOfStockProducts,
      featuredProducts,
      bestSellers,
      lowStockProducts,
      productsByCategory,
      stockReport: stockReport[0] || { totalStock: 0, avgPrice: 0, totalValue: 0 },
      monthlyProducts
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Duplicate product
// @route   POST /api/admin/products/:id/duplicate
// @access  Private/Admin
exports.duplicateProduct = async (req, res) => {
  try {
    const originalProduct = await Product.findOne({ _id: req.params.id, isDeleted: false });

    if (!originalProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Create duplicate
    const duplicateData = originalProduct.toObject();
    delete duplicateData._id;
    delete duplicateData.createdAt;
    delete duplicateData.updatedAt;
    delete duplicateData.viewCount;
    delete duplicateData.soldCount;

    // Generate new SKU and slug
    duplicateData.name = `${duplicateData.name} (Copy)`;
    duplicateData.sku = `${duplicateData.sku}-COPY`;
    duplicateData.slug = `${duplicateData.slug}-copy`;
    duplicateData.createdBy = req.user.id;

    const duplicateProduct = await Product.create(duplicateData);
    await duplicateProduct.populate('category', 'name slug');
    await duplicateProduct.populate('subcategory', 'name slug');

    res.status(201).json(duplicateProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
