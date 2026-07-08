import { Schema, model } from 'mongoose';

export interface Subcategory {
  name: string;
  slug: string;
  category: Schema.Types.ObjectId;
  description?: string;
  image?: string;
  icon?: string;
  isActive: boolean;
  sortOrder: number;
  metaTitle?: string;
  metaDescription?: string;
  deletedAt?: Date;
}

const subcategorySchema = new Schema<Subcategory>(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, index: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    description: { type: String },
    image: { type: String },
    icon: { type: String },
    isActive: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 },
    metaTitle: { type: String },
    metaDescription: { type: String },
    deletedAt: { type: Date }
  },
  { timestamps: true }
);

subcategorySchema.index({ category: 1, slug: 1 });

export const SubcategoryModel = model<Subcategory>('Subcategory', subcategorySchema);
