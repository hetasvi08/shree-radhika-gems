import { Schema, model } from 'mongoose';

export interface Review {
  user: Schema.Types.ObjectId;
  product: Schema.Types.ObjectId;
  rating: number;
  title?: string;
  comment: string;
  isVerifiedPurchase: boolean;
}

const reviewSchema = new Schema<Review>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String },
    comment: { type: String, required: true },
    isVerifiedPurchase: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const ReviewModel = model<Review>('Review', reviewSchema);
