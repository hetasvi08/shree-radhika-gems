import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Map, RotateCw, Truck } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { OrderCard } from '../components/orders/OrderCard';
import { OrderSkeleton } from '../components/orders/OrderSkeleton';
import { OrderStatusTimeline } from '../components/orders/OrderStatusTimeline';
import { loadOrderById, reorderOrder as reorderOrderThunk, cancelOrder as cancelOrderThunk, type Order } from '../features/orders/ordersSlice';
import { fetchInvoiceBlob } from '../services/ordersApi';
import { addToCart } from '../features/cart/cartSlice';
import { CancelOrderDialog } from '../components/orders/CancelOrderDialog';
import { useState } from 'react';
import type { AppDispatch, RootState } from '../store';

export const OrderDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { selectedOrder, detailLoading, actionLoading } = useSelector((state: RootState) => state.orders);
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null);

  useEffect(() => {
    if (id) {
      dispatch(loadOrderById(id));
    }
  }, [dispatch, id]);

  const downloadInvoice = async (orderId: string, invoiceNumber?: string) => {
    try {
      const blob = await fetchInvoiceBlob(orderId);
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${invoiceNumber ?? orderId}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.URL.revokeObjectURL(url);
      toast.success('Invoice download started.');
    } catch {
      toast.error('Unable to download the invoice right now.');
    }
  };

  const handleReorder = async (orderId: string) => {
    try {
      const payload = await dispatch(reorderOrderThunk(orderId)).unwrap();
      payload.availableItems.forEach((item) => {
        dispatch(addToCart({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          slug: item.slug
        }));
      });
      if (payload.unavailableItems.length > 0) {
        toast('Some items were skipped because they are unavailable.', { icon: '⚠️' });
      } else {
        toast.success('Order items added back to cart.');
      }
      navigate('/cart');
    } catch {
      toast.error('Unable to reorder this order right now.');
    }
  };

  const handleCancel = async (reason: string) => {
    if (!cancelTarget) return;
    try {
      await dispatch(cancelOrderThunk({ orderId: cancelTarget.id, reason })).unwrap();
      toast.success('Order cancelled successfully.');
      setCancelTarget(null);
      if (id) dispatch(loadOrderById(id));
    } catch {
      toast.error('Unable to cancel this order.');
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Order Details"
        title="A full breakdown of this gemstone order"
        description="Review products, shipping, timeline, invoices, cancellation, and reorder actions from one premium order detail screen."
        image="https://images.unsplash.com/photo-1614036417651-efe5912149d8?auto=format&fit=crop&w=1400&q=80"
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Button variant="secondary" onClick={() => navigate('/my-orders')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to My Orders
        </Button>

        <div className="mt-6">
          {detailLoading || !selectedOrder ? (
            <OrderSkeleton />
          ) : (
            <div className="space-y-6">
              <OrderCard
                order={selectedOrder}
                onViewDetails={() => {}}
                onDownloadInvoice={(orderId) => downloadInvoice(orderId, selectedOrder.invoiceNumber)}
                onCancel={setCancelTarget}
                onReorder={handleReorder}
                onTrack={(orderId) => navigate(`/my-orders/${orderId}/track`)}
                showViewDetailsButton={false}
              />

              <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <Truck className="h-4 w-4 text-gold-500" /> Tracking Snapshot
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-slate-600">
                    <div className="flex justify-between gap-4"><span>Courier Name</span><span className="font-medium text-ink">{selectedOrder.courierName ?? 'Not assigned'}</span></div>
                    <div className="flex justify-between gap-4"><span>Tracking Number</span><span className="font-medium text-ink">{selectedOrder.trackingNumber ?? 'Pending'}</span></div>
                    <div className="flex justify-between gap-4"><span>Shipment Date</span><span className="font-medium text-ink">{selectedOrder.shipmentDate ?? 'Pending'}</span></div>
                    <div className="flex justify-between gap-4"><span>Expected Delivery</span><span className="font-medium text-ink">{selectedOrder.estimatedDelivery ?? 'Pending'}</span></div>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
                  <div className="font-semibold text-ink">Order Notes</div>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {selectedOrder.notes || 'No special notes were added to this order.'}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="secondary" onClick={() => downloadInvoice(selectedOrder.id, selectedOrder.invoiceNumber)}>
                      <Download className="mr-2 h-4 w-4" /> Download Invoice
                    </Button>
                    <Button variant="secondary" onClick={() => navigate(`/my-orders/${selectedOrder.id}/track`)}>
                      <Map className="mr-2 h-4 w-4" /> Track Order
                    </Button>
                    <Button onClick={() => handleReorder(selectedOrder.id)} disabled={actionLoading}>
                      <RotateCw className="mr-2 h-4 w-4" /> Reorder
                    </Button>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
                <OrderStatusTimeline status={selectedOrder.status} />
              </div>
            </div>
          )}
        </div>
      </section>

      <CancelOrderDialog
        open={Boolean(cancelTarget)}
        loading={actionLoading}
        orderNumber={cancelTarget?.orderNumber}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
      />
    </div>
  );
};
