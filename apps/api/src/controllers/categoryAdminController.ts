import { Router } from 'express';
import { requireAuth, requireRole, AuthenticatedRequest } from '../middleware/auth.js';
import { CategoryModel } from '../models/Category.js';
import { SubcategoryModel } from '../models/Subcategory.js';
import { ProductModel } from '../models/Product.js';
import { ApiError } from '../utils/apiError.js';
import { uploadFields } from '../utils/upload.js';

export const categoryAdminRoutes = Router();

categoryAdminRoutes.use(requireAuth);
categoryAdminRoutes.use(requireRole('admin'));

// Get all categories
categoryAdminRoutes.get('/', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = '1', limit = '10' } = req.query;
    const query: any = { deletedAt: null };

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (status) {
      query.isActive = status === 'active';
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [categories, total] = await Promise.all([
      CategoryModel.find(query)
        .sort({ sortOrder: 1, name: 1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      CategoryModel.countDocuments(query)
    ]);

    res.json({
      data: categories,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get single category with subcategories
categoryAdminRoutes.get('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const category = await CategoryModel.findById(req.params.id);
    if (!category) {
      throw new ApiError(404, 'Category not found');
    }

    const subcategories = await SubcategoryModel.find({
      category: req.params.id,
      deletedAt: null
    }).sort({ sortOrder: 1 });

    const productCount = await ProductModel.countDocuments({
      category: req.params.id,
      deletedAt: null
    });

    res.json({
      ...category.toObject(),
      subcategories,
      productCount
    });
  } catch (error) {
    next(error);
  }
});

// Create category
categoryAdminRoutes.post('/', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const categoryData = req.body;

    // Handle category image
    const imageFile = files?.categoryImage?.[0] || files?.image?.[0];
    if (imageFile) {
      categoryData.image = `/uploads/${imageFile.filename}`;
    }

    // Handle category icon
    const iconFile = files?.categoryIcon?.[0] || files?.iconFile?.[0];
    if (iconFile) {
      categoryData.icon = `/uploads/${iconFile.filename}`;
    }

    // Auto-generate slug if not provided
    if (!categoryData.slug && categoryData.name) {
      categoryData.slug = categoryData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    }

    const category = await CategoryModel.create(categoryData);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
});

// Update category
categoryAdminRoutes.put('/:id', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const updateData = req.body;

    // Handle category image
    const imageFile = files?.categoryImage?.[0] || files?.image?.[0];
    if (imageFile) {
      updateData.image = `/uploads/${imageFile.filename}`;
    }

    // Handle category icon
    const iconFile = files?.categoryIcon?.[0] || files?.iconFile?.[0];
    if (iconFile) {
      updateData.icon = `/uploads/${iconFile.filename}`;
    }

    const category = await CategoryModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!category) {
      throw new ApiError(404, 'Category not found');
    }

    res.json(category);
  } catch (error) {
    next(error);
  }
});

// Delete category
categoryAdminRoutes.delete('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { permanent } = req.query;

    // Check if category has products
    const productCount = await ProductModel.countDocuments({
      category: req.params.id,
      deletedAt: null
    });

    if (productCount > 0) {
      throw new ApiError(400, `Cannot delete category with ${productCount} products`);
    }

    if (permanent === 'true') {
      const category = await CategoryModel.findByIdAndDelete(req.params.id);
      if (!category) {
        throw new ApiError(404, 'Category not found');
      }
      res.json({ message: 'Category permanently deleted' });
    } else {
      const category = await CategoryModel.findByIdAndUpdate(
        req.params.id,
        { deletedAt: new Date(), isActive: false },
        { new: true }
      );
      if (!category) {
        throw new ApiError(404, 'Category not found');
      }
      res.json({ message: 'Category deleted', category });
    }
  } catch (error) {
    next(error);
  }
});

// Get category products
categoryAdminRoutes.get('/:id/products', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { page = '1', limit = '10' } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      ProductModel.find({
        category: req.params.id,
        deletedAt: null
      })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      ProductModel.countDocuments({
        category: req.params.id,
        deletedAt: null
      })
    ]);

    res.json({
      data: products,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Subcategory routes
export const subcategoryAdminRoutes = Router();

subcategoryAdminRoutes.use(requireAuth);
subcategoryAdminRoutes.use(requireRole('admin'));

// Get all subcategories
subcategoryAdminRoutes.get('/', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { category, search, status, page = '1', limit = '10' } = req.query;
    const query: any = { deletedAt: null };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (status) {
      query.isActive = status === 'active';
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [subcategories, total] = await Promise.all([
      SubcategoryModel.find(query)
        .populate('category', 'name')
        .sort({ sortOrder: 1, name: 1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      SubcategoryModel.countDocuments(query)
    ]);

    res.json({
      data: subcategories,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get single subcategory
subcategoryAdminRoutes.get('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const subcategory = await SubcategoryModel.findById(req.params.id)
      .populate('category');

    if (!subcategory) {
      throw new ApiError(404, 'Subcategory not found');
    }

    const productCount = await ProductModel.countDocuments({
      subcategory: req.params.id,
      deletedAt: null
    });

    res.json({
      ...subcategory.toObject(),
      productCount
    });
  } catch (error) {
    next(error);
  }
});

// Create subcategory
subcategoryAdminRoutes.post('/', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const subcategoryData = req.body;

    // Validate category exists
    const category = await CategoryModel.findById(subcategoryData.category);
    if (!category) {
      throw new ApiError(404, 'Category not found');
    }

    // Handle subcategory image
    if (files?.subcategoryImage && files.subcategoryImage[0]) {
      subcategoryData.image = `/uploads/${files.subcategoryImage[0].filename}`;
    }

    // Handle subcategory icon
    if (files?.subcategoryIcon && files.subcategoryIcon[0]) {
      subcategoryData.icon = `/uploads/${files.subcategoryIcon[0].filename}`;
    }

    // Auto-generate slug if not provided
    if (!subcategoryData.slug && subcategoryData.name) {
      subcategoryData.slug = subcategoryData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    }

    const subcategory = await SubcategoryModel.create(subcategoryData);
    await subcategory.populate('category');

    res.status(201).json(subcategory);
  } catch (error) {
    next(error);
  }
});

// Update subcategory
subcategoryAdminRoutes.put('/:id', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const updateData = req.body;

    // Handle subcategory image
    if (files?.subcategoryImage && files.subcategoryImage[0]) {
      updateData.image = `/uploads/${files.subcategoryImage[0].filename}`;
    }

    // Handle subcategory icon
    if (files?.subcategoryIcon && files.subcategoryIcon[0]) {
      updateData.icon = `/uploads/${files.subcategoryIcon[0].filename}`;
    }

    const subcategory = await SubcategoryModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('category');

    if (!subcategory) {
      throw new ApiError(404, 'Subcategory not found');
    }

    res.json(subcategory);
  } catch (error) {
    next(error);
  }
});

// Delete subcategory
subcategoryAdminRoutes.delete('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { permanent } = req.query;

    // Check if subcategory has products
    const productCount = await ProductModel.countDocuments({
      subcategory: req.params.id,
      deletedAt: null
    });

    if (productCount > 0) {
      throw new ApiError(400, `Cannot delete subcategory with ${productCount} products`);
    }

    if (permanent === 'true') {
      const subcategory = await SubcategoryModel.findByIdAndDelete(req.params.id);
      if (!subcategory) {
        throw new ApiError(404, 'Subcategory not found');
      }
      res.json({ message: 'Subcategory permanently deleted' });
    } else {
      const subcategory = await SubcategoryModel.findByIdAndUpdate(
        req.params.id,
        { deletedAt: new Date(), isActive: false },
        { new: true }
      );
      if (!subcategory) {
        throw new ApiError(404, 'Subcategory not found');
      }
      res.json({ message: 'Subcategory deleted', subcategory });
    }
  } catch (error) {
    next(error);
  }
});
