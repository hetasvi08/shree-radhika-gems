import { Schema, model } from 'mongoose';

export interface Order {
  orderNumber: string;
  invoiceNumber: string;
  user: Schema.Types.ObjectId;
  items: Schema.Types.ObjectId[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  shippingAmount: number;
  totalAmount: number;
  paymentMethod: 'cod' | 'razorpay' | 'stripe' | 'paypal';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  status: 'pending' | 'confirmed' | 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  shippingAddress: {
    name: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  trackingNumber?: string;
  courierName?: string;
  shipmentDate?: Date;
  estimatedDelivery?: Date;
  cancellationReason?: string;
  cancelledAt?: Date;
  notes?: string;
}

const orderSchema = new Schema<Order>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    invoiceNumber: { type: String, required: true, unique: true, index: true, default: function (this: Order) {
      return `INV-${this.orderNumber}`;
    } },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [{ type: Schema.Types.ObjectId, ref: 'OrderItem' }],
    subtotal: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    shippingAmount: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['cod', 'razorpay', 'stripe', 'paypal'], default: 'cod' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    status: { type: String, enum: ['pending', 'confirmed', 'processing', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'], default: 'pending' },
    shippingAddress: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      line1: { type: String, required: true },
      line2: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      postalCode: { type: String, required: true }
    },
    trackingNumber: { type: String },
    courierName: { type: String },
    shipmentDate: { type: Date },
    estimatedDelivery: { type: Date },
    cancellationReason: { type: String },
    cancelledAt: { type: Date },
    notes: { type: String }
  },
  { timestamps: true }
);

export const OrderModel = model<Order>('Order', orderSchema);
