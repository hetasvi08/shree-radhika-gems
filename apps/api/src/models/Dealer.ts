import { Schema, model } from 'mongoose';

export interface Dealer {
  user?: Schema.Types.ObjectId;
  companyName: string;
  gstNumber?: string;
  contactPerson: string;
  email: string;
  phone: string;
  website?: string;
  status: 'pending' | 'approved' | 'rejected';
  wholesaleDiscount: number;
  notes?: string;
}

const dealerSchema = new Schema<Dealer>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    companyName: { type: String, required: true },
    gstNumber: { type: String },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    website: { type: String },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    wholesaleDiscount: { type: Number, default: 0 },
    notes: { type: String }
  },
  { timestamps: true }
);

export const DealerModel = model<Dealer>('Dealer', dealerSchema);
