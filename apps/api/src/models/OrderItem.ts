import { Schema, model } from 'mongoose';

export interface OrderItem {
  product: Schema.Types.ObjectId;
  title: string;
  sku: string;
  image?: string;
  price: number;
  quantity: number;
  subtotal: number;
}

const orderItemSchema = new Schema<OrderItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    title: { type: String, required: true },
    sku: { type: String, required: true },
    image: { type: String },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    subtotal: { type: Number, required: true }
  },
  { timestamps: true }
);

export const OrderItemModel = model<OrderItem>('OrderItem', orderItemSchema);
