import { Schema, model } from 'mongoose';

export interface Wishlist {
  user: Schema.Types.ObjectId;
  products: Schema.Types.ObjectId[];
}

const wishlistSchema = new Schema<Wishlist>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    products: [{ type: Schema.Types.ObjectId, ref: 'Product' }]
  },
  { timestamps: true }
);

export const WishlistModel = model<Wishlist>('Wishlist', wishlistSchema);
