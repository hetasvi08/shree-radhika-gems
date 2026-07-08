const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

// @desc    Get all categories
// @route   GET /api/admin/categories
// @access  Private/Admin
exports.getCategories = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { isDeleted: false };
    
    if (status) query.status = status;

    const categories = await Category.find(query)
      .sort({ displayOrder: 1, name: 1 });

    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single category
// @route   GET /api/admin/categories/:id
// @access  Private/Admin
exports.getCategory = async (req, res) => {
  try {
    const category = await Category.findOne({ _id: req.params.id, isDeleted: false })
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Get subcategories for this category
    const subcategories = await Subcategory.find({ category: req.params.id, isDeleted: false })
      .sort({ displayOrder: 1, name: 1 });

    res.json({ category, subcategories });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new category
// @route   POST /api/admin/categories
// @access  Private/Admin
exports.createCategory = async (req, res) => {
  try {
    const categoryData = req.body;
    categoryData.createdBy = req.user.id;

    // Check if slug already exists
    if (categoryData.slug) {
      const existingSlug = await Category.findOne({ slug: categoryData.slug });
      if (existingSlug) {
        return res.status(400).json({ message: 'Slug already exists' });
      }
    }

    const category = await Category.create(categoryData);
    res.status(201).json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update category
// @route   PUT /api/admin/categories/:id
// @access  Private/Admin
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findOne({ _id: req.params.id, isDeleted: false });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check if slug already exists (excluding current category)
    if (req.body.slug && req.body.slug !== category.slug) {
      const existingSlug = await Category.findOne({ slug: req.body.slug });
      if (existingSlug) {
        return res.status(400).json({ message: 'Slug already exists' });
      }
    }

    req.body.updatedBy = req.user.id;
    Object.assign(category, req.body);
    await category.save();

    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete category
// @route   DELETE /api/admin/categories/:id
// @access  Private/Admin
exports.deleteCategory = async (req, res) => {
  try {
    const { permanent } = req.query;
    const category = await Category.findOne({ _id: req.params.id });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check if category has products
    const Product = require('../models/Product');
    const productCount = await Product.countDocuments({ category: req.params.id, isDeleted: false });
    
    if (productCount > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete category with products. Please reassign or delete products first.' 
      });
    }

    if (permanent === 'true') {
      // Permanent delete
      await Category.findByIdAndDelete(req.params.id);
      // Also delete associated subcategories
      await Subcategory.deleteMany({ category: req.params.id });
      res.json({ message: 'Category permanently deleted' });
    } else {
      // Soft delete
      category.isDeleted = true;
      category.deletedAt = new Date();
      await category.save();
      // Also soft delete subcategories
      await Subcategory.updateMany(
        { category: req.params.id },
        { isDeleted: true, deletedAt: new Date() }
      );
      res.json({ message: 'Category deleted successfully' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Reorder categories
// @route   PUT /api/admin/categories/reorder
// @access  Private/Admin
exports.reorderCategories = async (req, res) => {
  try {
    const { categories } = req.body;

    if (!categories || !Array.isArray(categories)) {
      return res.status(400).json({ message: 'Invalid categories data' });
    }

    const updatePromises = categories.map(cat => 
      Category.findByIdAndUpdate(cat.id, { displayOrder: cat.order })
    );

    await Promise.all(updatePromises);

    res.json({ message: 'Categories reordered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
