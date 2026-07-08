import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, RotateCw, Map, Truck } from 'lucide-react';
import { Button } from '../ui/Button';
import { OrderStatusTimeline } from './OrderStatusTimeline';
import { canCancelOrder, formatCurrency, formatDate, getOrderStatusBadgeClasses, getPaymentStatusBadgeClasses, orderStatusLabelMap, paymentMethodLabelMap, paymentStatusLabelMap, type OrderStatus } from '../../features/orders/orderUtils';
import type { Order } from '../../features/orders/ordersSlice';

interface OrderCardProps {
  order: Order;
  onViewDetails: (orderId: string) => void;
  onDownloadInvoice: (orderId: string) => void;
  onCancel: (order: Order) => void;
  onReorder: (orderId: string) => void;
  onTrack: (orderId: string) => void;
  showViewDetailsButton?: boolean;
}

export const OrderCard = ({ order, onViewDetails, onDownloadInvoice, onCancel, onReorder, onTrack, showViewDetailsButton = true }: OrderCardProps) => {
  const [shippingOpen, setShippingOpen] = useState(false);
  const cancellable = canCancelOrder(order.status as OrderStatus);

  const primaryItems = order.items.slice(0, 2);
  const remainingCount = Math.max(order.items.length - primaryItems.length, 0);

  return (
    <article className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm transition hover:shadow-luxury">
      <div className="border-b border-border bg-gradient-to-r from-white to-ivory/60 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-gold-500">Order</span>
              <span className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-ink">{order.orderNumber}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{formatCurrency(order.totalAmount)}</h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span>{formatDate(order.createdAt)}</span>
              <span>•</span>
              <span>{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
              <span>•</span>
              <span>Estimated delivery {formatDate(order.estimatedDelivery)}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getOrderStatusBadgeClasses(order.status as OrderStatus)}`}>
              {orderStatusLabelMap[order.status as OrderStatus]}
            </span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getPaymentStatusBadgeClasses(order.paymentStatus)}`}>
              {paymentStatusLabelMap[order.paymentStatus]}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-ivory p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">Payment Method</p>
              <p className="mt-2 text-sm font-medium text-ink">{paymentMethodLabelMap[order.paymentMethod]}</p>
            </div>
            <div className="rounded-2xl border border-border bg-ivory p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">Total Amount</p>
              <p className="mt-2 text-sm font-medium text-ink">{formatCurrency(order.totalAmount)}</p>
            </div>
            <div className="rounded-2xl border border-border bg-ivory p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">Invoice</p>
              <p className="mt-2 text-sm font-medium text-ink">{order.invoiceNumber}</p>
            </div>
            <div className="rounded-2xl border border-border bg-ivory p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">Tracking</p>
              <p className="mt-2 text-sm font-medium text-ink">{order.trackingNumber ?? 'Pending'}</p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-border bg-white p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-500">Products</p>
                <h4 className="mt-1 font-semibold text-ink">Order contents</h4>
              </div>
              <span className="text-xs text-slate-500">{order.items.length} line item{order.items.length > 1 ? 's' : ''}</span>
            </div>
            <div className="space-y-3">
              {primaryItems.map((item) => (
                <div key={item.id} className="flex gap-3 rounded-2xl border border-border bg-ivory p-3">
                  <img
                    src={item.product?.image || item.image || 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80'}
                    alt={item.title}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{item.title}</p>
                    <p className="text-sm text-slate-500">Qty {item.quantity} • Unit {formatCurrency(item.price)}</p>
                    <p className="text-sm font-medium text-ink">Total {formatCurrency(item.subtotal)}</p>
                  </div>
                </div>
              ))}
              {remainingCount > 0 && (
                <div className="rounded-2xl border border-dashed border-border bg-white p-3 text-sm text-slate-600">
                  + {remainingCount} more product{remainingCount > 1 ? 's' : ''}
                </div>
              )}
            </div>
          </div>

          <OrderStatusTimeline status={order.status as OrderStatus} compact />
        </div>

        <div className="space-y-5">
          <details className="rounded-[1.5rem] border border-border bg-ivory p-4">
            <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-ink">
              Shipping Address
              <span className="text-slate-500">Collapsed by default</span>
            </summary>
            <div className="mt-4 space-y-1 text-sm text-slate-600">
              <p className="font-semibold text-ink">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 ? <p>{order.shippingAddress.line2}</p> : null}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state}, {order.shippingAddress.country} {order.shippingAddress.postalCode}</p>
            </div>
          </details>

          <div className="rounded-[1.5rem] border border-border bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Truck className="h-4 w-4 text-gold-500" /> Shipment Snapshot
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between gap-4"><span>Courier</span><span className="font-medium text-ink">{order.courierName ?? 'Assigned later'}</span></div>
              <div className="flex justify-between gap-4"><span>Shipment Date</span><span className="font-medium text-ink">{formatDate(order.shipmentDate)}</span></div>
              <div className="flex justify-between gap-4"><span>Estimated Delivery</span><span className="font-medium text-ink">{formatDate(order.estimatedDelivery)}</span></div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            {showViewDetailsButton && (
              <Button variant="secondary" className="w-full" onClick={() => onViewDetails(order.id)}>
                <ArrowRight className="mr-2 h-4 w-4" /> View Order Details
              </Button>
            )}
            <Button variant="secondary" className="w-full" onClick={() => onDownloadInvoice(order.id)}>
              <Download className="mr-2 h-4 w-4" /> Download Invoice
            </Button>
            <Button variant="secondary" className="w-full" onClick={() => onTrack(order.id)}>
              <Map className="mr-2 h-4 w-4" /> Track Order
            </Button>
            <Button className="w-full" onClick={() => onReorder(order.id)}>
              <RotateCw className="mr-2 h-4 w-4" /> Reorder
            </Button>
            <Button
              variant="secondary"
              className="w-full border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50"
              onClick={() => onCancel(order)}
              disabled={!cancellable}
            >
              Cancel Order
            </Button>
          </div>
          {!cancellable && (
            <p className="text-xs leading-5 text-slate-500">
              Orders can only be cancelled while they are Pending, Confirmed, Processing, or Packed.
            </p>
          )}
        </div>
      </div>
    </article>
  );
};
