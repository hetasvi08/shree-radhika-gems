export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
export type PaymentMethod = 'cod' | 'razorpay' | 'stripe' | 'paypal';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export const orderStatusLabelMap: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  processing: 'Processing',
  packed: 'Packed',
  shipped: 'Shipped',
  out_for_delivery: 'Out For Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

export const orderStatusSteps: OrderStatus[] = ['pending', 'confirmed', 'processing', 'packed', 'shipped', 'out_for_delivery', 'delivered'];

export const paymentMethodLabelMap: Record<PaymentMethod, string> = {
  cod: 'Cash on Delivery',
  razorpay: 'Razorpay',
  stripe: 'Stripe',
  paypal: 'PayPal'
};

export const paymentStatusLabelMap: Record<PaymentStatus, string> = {
  pending: 'Pending',
  paid: 'Paid',
  failed: 'Failed',
  refunded: 'Refunded'
};

export const canCancelOrder = (status: OrderStatus) => ['pending', 'confirmed', 'processing', 'packed'].includes(status);

export const formatCurrency = (value: number) => `₹${Number(value || 0).toLocaleString()}`;

export const formatDate = (value?: string | Date | null) => {
  if (!value) return 'N/A';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const getOrderStatusBadgeClasses = (status: OrderStatus) => {
  switch (status) {
    case 'delivered':
      return 'bg-emerald-100 text-emerald-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    case 'shipped':
    case 'out_for_delivery':
      return 'bg-blue-100 text-blue-800';
    case 'packed':
    case 'processing':
    case 'confirmed':
      return 'bg-amber-100 text-amber-800';
    default:
      return 'bg-slate-100 text-slate-700';
  }
};

export const getPaymentStatusBadgeClasses = (status: PaymentStatus) => {
  switch (status) {
    case 'paid':
      return 'bg-emerald-100 text-emerald-800';
    case 'failed':
      return 'bg-red-100 text-red-800';
    case 'refunded':
      return 'bg-slate-200 text-slate-700';
    default:
      return 'bg-amber-100 text-amber-800';
  }
};
