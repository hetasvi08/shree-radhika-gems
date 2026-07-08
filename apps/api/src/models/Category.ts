import { Schema, model } from 'mongoose';

export interface Category {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  isActive: boolean;
  sortOrder: number;
  metaTitle?: string;
  metaDescription?: string;
  deletedAt?: Date;
}

const categorySchema = new Schema<Category>(
  {
    name: { type: String, required: true, unique: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, sparse: true, index: true },
    description: { type: String },
    image: { type: String },
    icon: { type: String },
    isActive: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0, index: true },
    metaTitle: { type: String },
    metaDescription: { type: String },
    deletedAt: { type: Date }
  },
  { timestamps: true }
);

export const CategoryModel = model<Category>('Category', categorySchema);
