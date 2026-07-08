import { Schema, model } from 'mongoose';

export interface Blog {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  tags: string[];
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

const blogSchema = new Schema<Blog>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String },
    category: { type: String, required: true },
    tags: [{ type: String }],
    published: { type: Boolean, default: false },
    seoTitle: { type: String },
    seoDescription: { type: String }
  },
  { timestamps: true }
);

export const BlogModel = model<Blog>('Blog', blogSchema);
