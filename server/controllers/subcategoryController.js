const Subcategory = require('../models/Subcategory');
const Category = require('../models/Category');

// @desc    Get all subcategories
// @route   GET /api/admin/subcategories
// @access  Private/Admin
exports.getSubcategories = async (req, res) => {
  try {
    const { category, status } = req.query;
    const query = { isDeleted: false };
    
    if (category) query.category = category;
    if (status) query.status = status;

    const subcategories = await Subcategory.find(query)
      .populate('category', 'name slug')
      .sort({ displayOrder: 1, name: 1 });

    res.json(subcategories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single subcategory
// @route   GET /api/admin/subcategories/:id
// @access  Private/Admin
exports.getSubcategory = async (req, res) => {
  try {
    const subcategory = await Subcategory.findOne({ _id: req.params.id, isDeleted: false })
      .populate('category', 'name slug')
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    if (!subcategory) {
      return res.status(404).json({ message: 'Subcategory not found' });
    }

    res.json(subcategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new subcategory
// @route   POST /api/admin/subcategories
// @access  Private/Admin
exports.createSubcategory = async (req, res) => {
  try {
    const subcategoryData = req.body;
    subcategoryData.createdBy = req.user.id;

    // Check if category exists
    const category = await Category.findById(subcategoryData.category);
    if (!category) {
      return res.status(400).json({ message: 'Category not found' });
    }

    // Check if slug already exists
    if (subcategoryData.slug) {
      const existingSlug = await Subcategory.findOne({ slug: subcategoryData.slug });
      if (existingSlug) {
        return res.status(400).json({ message: 'Slug already exists' });
      }
    }

    const subcategory = await Subcategory.create(subcategoryData);
    await subcategory.populate('category', 'name slug');

    res.status(201).json(subcategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update subcategory
// @route   PUT /api/admin/subcategories/:id
// @access  Private/Admin
exports.updateSubcategory = async (req, res) => {
  try {
    const subcategory = await Subcategory.findOne({ _id: req.params.id, isDeleted: false });

    if (!subcategory) {
      return res.status(404).json({ message: 'Subcategory not found' });
    }

    // Check if category exists if being changed
    if (req.body.category) {
      const category = await Category.findById(req.body.category);
      if (!category) {
        return res.status(400).json({ message: 'Category not found' });
      }
    }

    // Check if slug already exists (excluding current subcategory)
    if (req.body.slug && req.body.slug !== subcategory.slug) {
      const existingSlug = await Subcategory.findOne({ slug: req.body.slug });
      if (existingSlug) {
        return res.status(400).json({ message: 'Slug already exists' });
      }
    }

    req.body.updatedBy = req.user.id;
    Object.assign(subcategory, req.body);
    await subcategory.save();
    await subcategory.populate('category', 'name slug');

    res.json(subcategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete subcategory
// @route   DELETE /api/admin/subcategories/:id
// @access  Private/Admin
exports.deleteSubcategory = async (req, res) => {
  try {
    const { permanent } = req.query;
    const subcategory = await Subcategory.findOne({ _id: req.params.id });

    if (!subcategory) {
      return res.status(404).json({ message: 'Subcategory not found' });
    }

    // Check if subcategory has products
    const Product = require('../models/Product');
    const productCount = await Product.countDocuments({ subcategory: req.params.id, isDeleted: false });
    
    if (productCount > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete subcategory with products. Please reassign or delete products first.' 
      });
    }

    if (permanent === 'true') {
      // Permanent delete
      await Subcategory.findByIdAndDelete(req.params.id);
      res.json({ message: 'Subcategory permanently deleted' });
    } else {
      // Soft delete
      subcategory.isDeleted = true;
      subcategory.deletedAt = new Date();
      await subcategory.save();
      res.json({ message: 'Subcategory deleted successfully' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Reorder subcategories
// @route   PUT /api/admin/subcategories/reorder
// @access  Private/Admin
exports.reorderSubcategories = async (req, res) => {
  try {
    const { subcategories } = req.body;

    if (!subcategories || !Array.isArray(subcategories)) {
      return res.status(400).json({ message: 'Invalid subcategories data' });
    }

    const updatePromises = subcategories.map(sub => 
      Subcategory.findByIdAndUpdate(sub.id, { displayOrder: sub.order })
    );

    await Promise.all(updatePromises);

    res.json({ message: 'Subcategories reordered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
