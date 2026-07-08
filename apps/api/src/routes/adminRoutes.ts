import { Router } from 'express';
import { requireAuth, requireRole, AuthenticatedRequest } from '../middleware/auth.js';
import { productAdminRoutes } from '../controllers/productAdminController.js';
import { categoryAdminRoutes, subcategoryAdminRoutes } from '../controllers/categoryAdminController.js';
import { ProductModel } from '../models/Product.js';
import { CategoryModel } from '../models/Category.js';
import { OrderModel } from '../models/Order.js';
import { UserModel } from '../models/User.js';
import { CertificateModel } from '../models/Certificate.js';
import { AppointmentModel } from '../models/Appointment.js';
import { BlogModel } from '../models/Blog.js';
import { ReviewModel } from '../models/Review.js';
import { CouponModel } from '../models/Coupon.js';
import { ApiError } from '../utils/apiError.js';
import { uploadFields } from '../utils/upload.js';

export const adminRoutes = Router();

// Apply authentication and admin role check to all admin routes
adminRoutes.use(requireAuth);
adminRoutes.use(requireRole('admin'));

// Dashboard Stats
adminRoutes.get('/stats', async (_req: AuthenticatedRequest, res, next) => {
  try {
    const [
      totalProducts,
      totalCategories,
      totalOrders,
      totalCustomers,
      totalRevenue,
      pendingOrders,
      completedOrders,
      lowStockProducts
    ] = await Promise.all([
      ProductModel.countDocuments({ isActive: true, deletedAt: null }),
      CategoryModel.countDocuments({ isActive: true, deletedAt: null }),
      OrderModel.countDocuments(),
      UserModel.countDocuments({ role: 'customer' }),
      OrderModel.aggregate([
        { $match: { status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]),
      OrderModel.countDocuments({ status: 'pending' }),
      OrderModel.countDocuments({ status: 'delivered' }),
      ProductModel.countDocuments({ stock: { $lt: 5 }, deletedAt: null })
    ]);

    res.json({
      totalProducts,
      totalCategories,
      totalOrders,
      totalCustomers,
      totalRevenue: totalRevenue[0]?.total || 0,
      pendingOrders,
      completedOrders,
      lowStockProducts
    });
  } catch (error) {
    next(error);
  }
});

// Mount new controllers
adminRoutes.use('/products', productAdminRoutes);
adminRoutes.use('/categories', categoryAdminRoutes);
adminRoutes.use('/subcategories', subcategoryAdminRoutes);

// Orders
adminRoutes.get('/orders', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } }
      ];
    }

    const orders = await OrderModel.find(query)
      .populate('user', 'fullName email')
      .populate('items')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await OrderModel.countDocuments(query);

    res.json({ orders, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/orders/:id/status', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { status } = req.body;
    const order = await OrderModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) {
      throw new ApiError(404, 'Order not found');
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
});

// Customers
adminRoutes.get('/customers', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = { role: 'customer' };

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const customers = await UserModel.find(query)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await UserModel.countDocuments(query);

    res.json({ customers, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/customers/:id/block', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { isBlocked } = req.body;
    const customer = await UserModel.findByIdAndUpdate(
      req.params.id,
      { isBlocked },
      { new: true }
    );
    if (!customer) {
      throw new ApiError(404, 'Customer not found');
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
});

// Certificates
adminRoutes.get('/certificates', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (search) {
      query.$or = [
        { certificateNumber: { $regex: search, $options: 'i' } }
      ];
    }

    const certificates = await CertificateModel.find(query)
      .populate('product', 'title')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await CertificateModel.countDocuments(query);

    res.json({ certificates, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

// Consultations
adminRoutes.get('/consultations', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { customerName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const consultations = await AppointmentModel.find(query)
      .sort({ date: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await AppointmentModel.countDocuments(query);

    res.json({ consultations, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/consultations/:id/status', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { status } = req.body;
    const consultation = await AppointmentModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!consultation) {
      throw new ApiError(404, 'Consultation not found');
    }
    res.json(consultation);
  } catch (error) {
    next(error);
  }
});

// Blog
adminRoutes.get('/blog', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const blogs = await BlogModel.find(query)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await BlogModel.countDocuments(query);

    res.json({ blogs, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

adminRoutes.post('/blog', uploadFields, async (req: AuthenticatedRequest, res, next) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const blogData = req.body;

    // Handle blog image
    if (files?.blogImage && files.blogImage[0]) {
      blogData.image = `/uploads/${files.blogImage[0].filename}`;
    }

    const blog = await BlogModel.create(blogData);
    res.status(201).json(blog);
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/blog/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const blog = await BlogModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!blog) {
      throw new ApiError(404, 'Blog post not found');
    }
    res.json(blog);
  } catch (error) {
    next(error);
  }
});

adminRoutes.delete('/blog/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const blog = await BlogModel.findByIdAndDelete(req.params.id);
    if (!blog) {
      throw new ApiError(404, 'Blog post not found');
    }
    res.json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    next(error);
  }
});

// Reviews
adminRoutes.get('/reviews', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { customerName: { $regex: search, $options: 'i' } },
        { comment: { $regex: search, $options: 'i' } }
      ];
    }

    const reviews = await ReviewModel.find(query)
      .populate('product', 'title')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await ReviewModel.countDocuments(query);

    res.json({ reviews, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/reviews/:id/status', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { status } = req.body;
    const review = await ReviewModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!review) {
      throw new ApiError(404, 'Review not found');
    }
    res.json(review);
  } catch (error) {
    next(error);
  }
});

adminRoutes.delete('/reviews/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const review = await ReviewModel.findByIdAndDelete(req.params.id);
    if (!review) {
      throw new ApiError(404, 'Review not found');
    }
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
});

// Coupons
adminRoutes.get('/coupons', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (status) query.isActive = status === 'active';
    if (search) {
      query.code = { $regex: search, $options: 'i' };
    }

    const coupons = await CouponModel.find(query)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await CouponModel.countDocuments(query);

    res.json({ coupons, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    next(error);
  }
});

adminRoutes.post('/coupons', async (req: AuthenticatedRequest, res, next) => {
  try {
    const coupon = await CouponModel.create(req.body);
    res.status(201).json(coupon);
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/coupons/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const coupon = await CouponModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!coupon) {
      throw new ApiError(404, 'Coupon not found');
    }
    res.json(coupon);
  } catch (error) {
    next(error);
  }
});

adminRoutes.delete('/coupons/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const coupon = await CouponModel.findByIdAndDelete(req.params.id);
    if (!coupon) {
      throw new ApiError(404, 'Coupon not found');
    }
    res.json({ message: 'Coupon deleted successfully' });
  } catch (error) {
    next(error);
  }
});

// Settings
adminRoutes.get('/settings', async (_req: AuthenticatedRequest, res, next) => {
  try {
    // In a real app, this would come from a Settings model
    const settings = {
      companyName: 'Shree Radhika Gems',
      companyEmail: 'info@shreeradhikagems.com',
      companyPhone: '+91 98765 43210',
      companyAddress: '123 Gem Street, Jaipur, Rajasthan, India',
      socialMedia: {
        facebook: 'https://facebook.com/shreeradhikagems',
        instagram: 'https://instagram.com/shreeradhikagems',
        twitter: 'https://twitter.com/shreeradhikagems',
        youtube: 'https://youtube.com/shreeradhikagems'
      },
      shipping: {
        domesticShipping: 500,
        internationalShipping: 2000,
        freeShippingThreshold: 10000
      },
      tax: {
        taxRate: 18,
        taxIncluded: true
      },
      payment: {
        stripePublicKey: '',
        paypalClientId: '',
        razorpayKeyId: ''
      }
    };
    res.json(settings);
  } catch (error) {
    next(error);
  }
});

adminRoutes.put('/settings', async (req: AuthenticatedRequest, res, next) => {
  try {
    // In a real app, this would update a Settings model
    res.json({ message: 'Settings updated successfully', settings: req.body });
  } catch (error) {
    next(error);
  }
});
