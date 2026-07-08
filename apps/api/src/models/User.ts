import bcrypt from 'bcryptjs';
import { Schema, model, type HydratedDocument } from 'mongoose';

export interface User {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role: 'customer' | 'admin' | 'dealer';
  googleId?: string;
  avatar?: string;
  refreshToken?: string;
  addresses: Array<{
    label: string;
    name: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    isDefault: boolean;
  }>;
  wishlistItems: string[];
}

const addressSchema = new Schema(
  {
    label: { type: String, default: 'Home' },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    line1: { type: String, required: true },
    line2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
    postalCode: { type: String, required: true },
    isDefault: { type: Boolean, default: false }
  },
  { _id: false }
);

const userSchema = new Schema<User>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, select: false },
    phone: { type: String },
    role: { type: String, enum: ['customer', 'admin', 'dealer'], default: 'customer' },
    googleId: { type: String },
    avatar: { type: String },
    refreshToken: { type: String, select: false },
    addresses: { type: [addressSchema], default: [] },
    wishlistItems: [{ type: Schema.Types.ObjectId, ref: 'Product' }]
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) {
    return next();
  }

  this.password = await bcrypt.hash(this.password, 12);
  next();
});

export const UserModel = model<User>('User', userSchema);
export type UserDocument = HydratedDocument<User>;
