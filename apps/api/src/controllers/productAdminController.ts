import { Router } from 'express';
import { requireAuth, requireRole, AuthenticatedRequest } from '../middleware/auth.js';
import { ProductModel } from '../models/Product.js';
import { CategoryModel } from '../models/Category.js';
import { SubcategoryModel } from '../models/Subcategory.js';
import { OrderModel } from '../models/Order.js';
import { UserModel } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { uploadFields } from '../utils/upload.js';

export const productAdminRoutes = Router();

productAdminRoutes.use(requireAuth);
productAdminRoutes.use(requireRole('admin'));

const parseCsv = (value: unknown) => {
  if (Array.isArray(value)) return value;
  if (typeof value !== 'string') return [];
  return value.split(',').map((item) => item.trim()).filter(Boolean);
};

const parseBoolean = (value: unknown, fallback = false) => {
  if (value === undefined) return fallback;
  return value === true || value === 'true' || value === 'on' || value === '1';
};

const parseNumberField = (data: any, field: string) => {
  if (data[field] !== undefined && data[field] !== '') {
    data[field] = Number(data[field]);
  } else {
    delete data[field];
  }
};

const normalizeProductPayload = (data: any, existingProduct?: any) => {
  if (data.originalPrice !== undefined && data.price === undefined) data.price = data.originalPrice;
  if (data.stockQuantity !== undefined && data.stock === undefined) data.stock = data.stockQuantity;
  if (data.metaTitle !== undefined && data.seoTitle === undefined) data.seoTitle = data.metaTitle;
  if (data.metaDescription !== undefined && data.seoDescription === undefined) data.seoDescription = data.metaDescription;
  if (data.keywords !== undefined && data.seoKeywords === undefined) data.seoKeywords = data.keywords;
  if (data.availability === 'preorder') data.availability = 'on_order';

  data.tags = parseCsv(data.tags);
  data.seoKeywords = parseCsv(data.seoKeywords);

  [
    'price',
    'salePrice',
    'wholesalePrice',
    'discountPercentage',
    'tax',
    'shippingCharges',
    'stock',
    'lowStockAlert',
    'caratWeight'
  ].forEach((field) => parseNumberField(data, field));

  data.isFeatured = parseBoolean(data.isFeatured, existingProduct?.isFeatured ?? false);
  data.isBestSeller = parseBoolean(data.isBestSeller, existingProduct?.isBestSeller ?? false);
  data.isNewArrival = parseBoolean(data.isNewArrival, existingProduct?.isNewArrival ?? false);
  data.isTrending = parseBoolean(data.isTrending, existingProduct?.isTrending ?? false);
  data.isRecommended = parseBoolean(data.isRecommended, existingProduct?.isRecommended ?? false);
  data.isActive = data.status ? data.status !== 'hidden' : parseBoolean(data.isActive, existingProduct?.isActive ?? true);

  delete data.originalPrice;
  delete data.stockQuantity;
  delete data.metaTitle;
  delete data.metaDescription;
  delete data.keywords;
  delete data.skuManagement;
  delete data.featuredImageId;
  delete data.featuredImageIndex;
  delete data.imagesMeta;
  delete data.imageAlt;
};

const buildImages = (files: Express.Multer.File[] = [], rawMeta?: string, existingImages: any[] = []) => {
  let meta: any[] = [];
  if (rawMeta) {
    try {
      meta = JSON.parse(rawMeta);
    } catch {
      meta = [];
    }
  }

  if (!files.length && !meta.length) return undefined;

  const uploaded = [...files];
  const images = meta
    .map((item, index) => {
      const isExisting = item.url && !String(item.url).startsWith('blob:');
      if (isExisting) {
        const previous = existingImages.find((image) => image.url === item.url) || {};
        return {
          url: item.url,
          alt: previous.alt || `Product image ${index + 1}`,
          isFeatured: Boolean(item.isFeatured)
        };
      }

      const file = uploaded.shift();
      if (!file) return null;
      return {
        url: `/uploads/${file.filename}`,
        alt: file.originalname,
        isFeatured: Boolean(item.isFeatured)
      };
    })
    .filter(Boolean);

  uploaded.forEach((file, index) => {
    images.push({
      url: `/uploads/${file.filename}`,
      alt: file.originalname,
      isFeatured: images.length === 0 && index === 0
    });
  });

  if (images.length && !images.some((image: any) => image.isFeatured)) {
    (images[0] as any).isFeatured = true;
  }

  return images;
};

// Get product analytics
productAdminRoutes.get('/analytics/overview', async (req: AuthenticatedRequest, res, next) => {
  try {
    const [
      totalProducts,
      activeProducts,
      outOfStock,
      featuredProducts,
      bestSellers,
      lowStockProducts,
      productsByCategory,
      stockReport,
      monthlyAdded
    ] = await Promise.all([
      ProductModel.countDocuments({ deletedAt: null }),
      ProductModel.countDocuments({ status: 'active', deletedAt: null }),
      ProductModel.countDocuments({ status: 'out_of_stock', deletedAt: null }),
      ProductModel.countDocuments({ isFeatured: true, deletedAt: null }),
      ProductModel.countDocuments({ isBestSeller: true, deletedAt: null }),
      ProductModel.countDocuments({ stock: { $lt: 5 }, deletedAt: null }),
      ProductModel.aggregate([
        { $match: { deletedAt: null } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'category' } },
        { $unwind: { path: '$category', preserveNullAndEmptyArrays: true } },
        { $project: { category: '$category.name', count: 1, _id: 0 } }
      ]),
      ProductModel.aggregate([
        { $match: { deletedAt: null } },
        {
          $group: {
            _id: null,
            totalStock: { $sum: '$stock' },
            lowStock: { $sum: { $cond: [{ $lt: ['$stock', 5] }, 1, 0] } },
            outOfStock: { $sum: { $cond: [{ $eq: ['$stock', 0] }, 1, 0] } }
          }
        }
      ]),
      ProductModel.aggregate([
        { $match: { deletedAt: null } },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' }
            },
            count: { $sum: 1 }
          }
        },
        { $sort: { '_id.year': -1, '_id.month': -1 } },
        { $limit: 12 },
        {
          $project: {
            _id: 0,
            date: {
              $dateFromParts: {
                year: '$_id.year',
                month: '$_id.month',
                day: 1
              }
            },
            count: 1
          }
        },
        { $sort: { date: 1 } }
      ])
    ]);

    res.json({
      totalProducts,
      activeProducts,
      outOfStock,
      featuredProducts,
      bestSellers,
      lowStockProducts,
      productsByCategory,
      stockReport: stockReport[0] || { totalStock: 0, lowStock: 0, outOfStock: 0 },
      monthlyAdded
    });
  } catch (error) {
    next(error);
  }
});

// Export products to CSV
productAdminRoutes.get('/export/csv', async (req: AuthenticatedRequest, res, next) => {
  try {
    const products = await ProductModel.find({ deletedAt: null })
      .populate('category', 'name')
      .populate('subcategory', 'name')
      .lean();

    const headers = [
      'ID',
      'Title',
      'SKU',
      'Brand',
      'Category',
      'Subcategory',
      'Price',
      'Sale Price',
      'Stock',
      'Status',
      'Featured',
      'Best Seller',
      'Created At'
    ];

    const rows = products.map(p => [
      p._id,
      p.title,
      p.sku,
      p.brand || '',
      (p.category as any)?.name || '',
      (p.subcategory as any)?.name || '',
      p.price,
      p.salePrice || '',
      p.stock,
      p.status || 'active',
      p.isFeatured ? 'Yes' : 'No',
      p.isBestSeller ? 'Yes' : 'No',
      new Date((p as any).createdAt).toISOString()
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="products-${Date.now()}.csv"`);
    res.send(csv);
  } catch (error) {
    next(error);
  }
});

// Export products to JSON
productAdminRoutes.get('/export/json', async (req: AuthenticatedRequest, res, next) => {
  try {
    const products = await ProductModel.find({ deletedAt: null })
      .populate('category', 'name')
      .populate('subcategory', 'name')
      .lean();

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="products-${Date.now()}.json"`);
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// Get all products with advanced filtering
productAdminRoutes.get('/', async (req: AuthenticatedRequest, res, next) => {
  try {
    const {
      search,
      status,
      category,
      subcategory,
      featured,
      bestSeller,
      stock,
      priceMin,
      priceMax,
      sort = '-createdAt',
      page = '1',
      limit = '10'
    } = req.query;

    const query: any = { deletedAt: null };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
        { certificationNumber: { $regex: search, $options: 'i' } }
      ];
    }

    if (status) {
      if (status === 'active') query.status = 'active';
      else if (status === 'draft') query.status = 'draft';
      else if (status === 'out_of_stock') query.status = 'out_of_stock';
      else if (status === 'hidden') query.status = 'hidden';
    }

    if (category) query.category = category;
    if (subcategory) query.subcategory = subcategory;

    if (featured === 'true') query.isFeatured = true;
    if (bestSeller === 'true') query.isBestSeller = true;

    if (stock === 'low') query.stock = { $lte: 5 };
    if (stock === 'out') query.stock = 0;
    if (stock === 'available') query.stock = { $gt: 0 };

    if (priceMin || priceMax) {
      query.price = {};
      if (priceMin) query.price.$gte = Number(priceMin);
      if (priceMax) query.price.$lte = Number(priceMax);
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      ProductModel.find(query)
        .populate('category', 'name')
        .populate('subcategory', 'name')
        .sort(sort as string)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      ProductModel.countDocuments(query)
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

// Get single product
productAdminRoutes.get('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const product = await ProductModel.findById(req.params.id)
      .populate('category')
      .populate('subcategory');

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
});

// Create product
productAdminRoutes.post('/', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const productData = req.body;

    if (!productData.slug && productData.title) {
      productData.slug = productData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    }

    const images = buildImages(files?.images, productData.imagesMeta);
    if (images) productData.images = images;

    const videoFile = files?.video?.[0] || files?.productVideo?.[0];
    if (videoFile) productData.videoUrl = `/uploads/${videoFile.filename}`;

    const certificateFile = files?.certificatePdf?.[0] || files?.certificate?.[0];
    if (certificateFile) productData.certificatePdf = `/uploads/${certificateFile.filename}`;

    normalizeProductPayload(productData);

    const product = await ProductModel.create(productData);
    await product.populate('category');
    await product.populate('subcategory');

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

// Update product
productAdminRoutes.put('/:id', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const updateData = req.body;
    const existingProduct = await ProductModel.findById(req.params.id);

    if (!existingProduct) {
      throw new ApiError(404, 'Product not found');
    }

    const images = buildImages(files?.images, updateData.imagesMeta, existingProduct.images || []);
    if (images) updateData.images = images;

    const videoFile = files?.video?.[0] || files?.productVideo?.[0];
    if (videoFile) updateData.videoUrl = `/uploads/${videoFile.filename}`;

    const certificateFile = files?.certificatePdf?.[0] || files?.certificate?.[0];
    if (certificateFile) updateData.certificatePdf = `/uploads/${certificateFile.filename}`;

    normalizeProductPayload(updateData, existingProduct);

    const product = await ProductModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('category').populate('subcategory');

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
});

// Duplicate product
productAdminRoutes.post('/:id/duplicate', async (req: AuthenticatedRequest, res, next) => {
  try {
    const product = await ProductModel.findById(req.params.id);
    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    const productData = product.toObject();
    delete (productData as any)._id;
    delete (productData as any).createdAt;
    delete (productData as any).updatedAt;

    // Create new SKU
    productData.sku = `${productData.sku}-COPY-${Date.now()}`;
    productData.slug = `${productData.slug}-copy-${Date.now()}`;
    productData.title = `${productData.title} (Copy)`;

    const newProduct = await ProductModel.create(productData);
    await newProduct.populate('category');
    await newProduct.populate('subcategory');

    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});

// Change product status
productAdminRoutes.put('/:id/status', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { status } = req.body;

    if (!['active', 'draft', 'out_of_stock', 'hidden'].includes(status)) {
      throw new ApiError(400, 'Invalid status');
    }

    const product = await ProductModel.findByIdAndUpdate(
      req.params.id,
      { status, isActive: status !== 'hidden' },
      { new: true }
    );

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
});

// Delete product (soft delete)
productAdminRoutes.delete('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { permanent } = req.query;

    if (permanent === 'true') {
      // Permanent delete
      const product = await ProductModel.findByIdAndDelete(req.params.id);
      if (!product) {
        throw new ApiError(404, 'Product not found');
      }
      res.json({ message: 'Product permanently deleted' });
    } else {
      // Soft delete
      const product = await ProductModel.findByIdAndUpdate(
        req.params.id,
        { deletedAt: new Date(), isActive: false },
        { new: true }
      );
      if (!product) {
        throw new ApiError(404, 'Product not found');
      }
      res.json({ message: 'Product deleted', product });
    }
  } catch (error) {
    next(error);
  }
});

// Bulk delete products
productAdminRoutes.post('/bulk/delete', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { ids, permanent } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      throw new ApiError(400, 'Product IDs are required');
    }

    if (permanent === true) {
      await ProductModel.deleteMany({ _id: { $in: ids } });
    } else {
      await ProductModel.updateMany(
        { _id: { $in: ids } },
        { deletedAt: new Date(), isActive: false }
      );
    }

    res.json({ message: `${ids.length} products deleted` });
  } catch (error) {
    next(error);
  }
});

// Bulk update status
productAdminRoutes.post('/bulk/status', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { ids, status } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      throw new ApiError(400, 'Product IDs are required');
    }

    if (!['active', 'draft', 'out_of_stock', 'hidden'].includes(status)) {
      throw new ApiError(400, 'Invalid status');
    }

    await ProductModel.updateMany(
      { _id: { $in: ids } },
      { status, isActive: status !== 'hidden' }
    );

    res.json({ message: `${ids.length} products status updated` });
  } catch (error) {
    next(error);
  }
});

// Bulk update featured
productAdminRoutes.post('/bulk/featured', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { ids, featured } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      throw new ApiError(400, 'Product IDs are required');
    }

    await ProductModel.updateMany(
      { _id: { $in: ids } },
      { isFeatured: featured === true }
    );

    res.json({ message: `${ids.length} products featured status updated` });
  } catch (error) {
    next(error);
  }
});

// Bulk update category
productAdminRoutes.post('/bulk/category', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { ids, categoryId } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      throw new ApiError(400, 'Product IDs are required');
    }

    const category = await CategoryModel.findById(categoryId);
    if (!category) {
      throw new ApiError(404, 'Category not found');
    }

    await ProductModel.updateMany(
      { _id: { $in: ids } },
      { category: categoryId }
    );

    res.json({ message: `${ids.length} products category updated` });
  } catch (error) {
    next(error);
  }
});

