import { Schema, model } from 'mongoose';

export interface ProductImage {
  url: string;
  alt?: string;
  isFeatured?: boolean;
}

export interface Product {
  title: string;
  slug: string;
  sku: string;
  brand?: string;
  category: Schema.Types.ObjectId;
  subcategory?: Schema.Types.ObjectId;
  description: string;
  shortDescription?: string;
  price: number;
  salePrice?: number;
  wholesalePrice?: number;
  discountPercentage?: number;
  tax?: number;
  shippingCharges?: number;
  stock: number;
  lowStockAlert?: number;
  availability?: 'in_stock' | 'out_of_stock' | 'on_order';
  gemType?: string;
  caratWeight?: number;
  shape?: string;
  color?: string;
  clarity?: string;
  origin?: string;
  treatment?: string;
  certificationNumber?: string;
  certificatePdf?: string;
  astrologicalBenefits?: string;
  certificate?: Schema.Types.ObjectId;
  images: ProductImage[];
  videoUrl?: string;
  youtubeUrl?: string;
  treatmentDetails?: string;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isTrending?: boolean;
  isRecommended?: boolean;
  isActive: boolean;
  status?: 'active' | 'draft' | 'out_of_stock' | 'hidden';
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  seoUrl?: string;
  deletedAt?: Date;
}

const imageSchema = new Schema<ProductImage>(
  {
    url: { type: String, required: true },
    alt: { type: String },
    isFeatured: { type: Boolean, default: false }
  },
  { _id: false }
);

const productSchema = new Schema<Product>(
  {
    title: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, sparse: true, index: true },
    sku: { type: String, required: true, unique: true, sparse: true, index: true },
    brand: { type: String, index: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    subcategory: { type: Schema.Types.ObjectId, ref: 'Subcategory', index: true },
    description: { type: String, required: true },
    shortDescription: { type: String },
    price: { type: Number, required: true },
    salePrice: { type: Number },
    wholesalePrice: { type: Number },
    discountPercentage: { type: Number },
    tax: { type: Number },
    shippingCharges: { type: Number },
    stock: { type: Number, default: 0, index: true },
    lowStockAlert: { type: Number, default: 5 },
    availability: { type: String, enum: ['in_stock', 'out_of_stock', 'on_order'], default: 'in_stock' },
    gemType: { type: String },
    caratWeight: { type: Number },
    shape: { type: String },
    color: { type: String },
    clarity: { type: String },
    origin: { type: String },
    treatment: { type: String },
    certificationNumber: { type: String, index: true },
    certificatePdf: { type: String },
    astrologicalBenefits: { type: String },
    certificate: { type: Schema.Types.ObjectId, ref: 'Certificate' },
    images: { type: [imageSchema], default: [] },
    videoUrl: { type: String },
    youtubeUrl: { type: String },
    treatmentDetails: { type: String },
    isFeatured: { type: Boolean, default: false, index: true },
    isBestSeller: { type: Boolean, default: false, index: true },
    isNewArrival: { type: Boolean, default: false, index: true },
    isTrending: { type: Boolean, default: false },
    isRecommended: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
    status: { type: String, enum: ['active', 'draft', 'out_of_stock', 'hidden'], default: 'active', index: true },
    tags: [{ type: String, index: true }],
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: [{ type: String }],
    seoUrl: { type: String },
    deletedAt: { type: Date }
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text', tags: 'text' });
productSchema.index({ createdAt: -1 });
productSchema.index({ category: 1, stock: 1 });

export const ProductModel = model<Product>('Product', productSchema);
