const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  shortDescription: {
    type: String,
    trim: true
  },
  fullDescription: {
    type: String,
    required: true
  },
  sku: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  brand: {
    type: String,
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subcategory'
  },
  tags: [{
    type: String,
    trim: true
  }],

  // Gemstone Details
  gemType: {
    type: String,
    trim: true
  },
  origin: {
    type: String,
    required: true,
    trim: true
  },
  caratWeight: {
    type: Number,
    required: true
  },
  shape: {
    type: String,
    trim: true
  },
  color: {
    type: String,
    trim: true
  },
  clarity: {
    type: String,
    trim: true
  },
  treatment: {
    type: String,
    trim: true
  },
  certificationNumber: {
    type: String,
    trim: true
  },
  certificatePdf: {
    type: String
  },
  astrologicalBenefits: {
    type: String
  },

  // Pricing
  originalPrice: {
    type: Number,
    required: true
  },
  salePrice: {
    type: Number,
    required: true
  },
  discountPercentage: {
    type: Number,
    default: 0
  },
  tax: {
    type: Number,
    default: 0
  },
  shippingCharges: {
    type: Number,
    default: 0
  },

  // Inventory
  stockQuantity: {
    type: Number,
    required: true,
    default: 0
  },
  lowStockAlert: {
    type: Number,
    default: 5
  },
  availability: {
    type: String,
    enum: ['in_stock', 'out_of_stock', 'pre_order'],
    default: 'in_stock'
  },

  // Images
  images: [{
    url: String,
    alt: String,
    isFeatured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  }],

  // Videos
  videoUrl: {
    type: String
  },
  youtubeVideoUrl: {
    type: String
  },

  // SEO
  metaTitle: {
    type: String
  },
  metaDescription: {
    type: String
  },
  keywords: [{
    type: String
  }],
  seoUrl: {
    type: String
  },

  // Product Options
  isFeatured: {
    type: Boolean,
    default: false
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  isNewArrival: {
    type: Boolean,
    default: false
  },
  isTrending: {
    type: Boolean,
    default: false
  },
  isRecommended: {
    type: Boolean,
    default: false
  },

  // Product Status
  status: {
    type: String,
    enum: ['active', 'draft', 'out_of_stock', 'hidden'],
    default: 'draft'
  },

  // Soft Delete
  isDeleted: {
    type: Boolean,
    default: false
  },
  deletedAt: {
    type: Date
  },

  // Analytics
  viewCount: {
    type: Number,
    default: 0
  },
  soldCount: {
    type: Number,
    default: 0
  },

  // Created by admin
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes for faster searching
productSchema.index({ name: 'text', shortDescription: 'text', fullDescription: 'text' });
productSchema.index({ sku: 1 });
productSchema.index({ category: 1 });
productSchema.index({ subcategory: 1 });
productSchema.index({ status: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ isBestSeller: 1 });
productSchema.index({ originalPrice: 1 });
productSchema.index({ salePrice: 1 });
productSchema.index({ stockQuantity: 1 });
productSchema.index({ createdAt: -1 });

// Generate slug from name before saving
productSchema.pre('save', function(next) {
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Calculate discount percentage before saving
productSchema.pre('save', function(next) {
  if (this.isModified('originalPrice') || this.isModified('salePrice')) {
    if (this.originalPrice > 0 && this.salePrice < this.originalPrice) {
      this.discountPercentage = Math.round(((this.originalPrice - this.salePrice) / this.originalPrice) * 100);
    } else {
      this.discountPercentage = 0;
    }
  }
  next();
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
