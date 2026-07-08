import { Schema, model } from 'mongoose';

export interface Rfq {
  dealer: Schema.Types.ObjectId;
  product?: Schema.Types.ObjectId;
  message: string;
  quantity: number;
  budget?: number;
  status: 'open' | 'quoted' | 'accepted' | 'closed';
}

const rfqSchema = new Schema<Rfq>(
  {
    dealer: { type: Schema.Types.ObjectId, ref: 'Dealer', required: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    message: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    budget: { type: Number },
    status: { type: String, enum: ['open', 'quoted', 'accepted', 'closed'], default: 'open' }
  },
  { timestamps: true }
);

export const RfqModel = model<Rfq>('Rfq', rfqSchema);
