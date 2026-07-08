import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPinned, Truck, CalendarDays, Hash } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { OrderStatusTimeline } from '../components/orders/OrderStatusTimeline';
import { OrderSkeleton } from '../components/orders/OrderSkeleton';
import { loadOrderById } from '../features/orders/ordersSlice';
import type { AppDispatch, RootState } from '../store';

export const TrackOrderPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { selectedOrder, detailLoading } = useSelector((state: RootState) => state.orders);

  useEffect(() => {
    if (id) {
      dispatch(loadOrderById(id));
    }
  }, [dispatch, id]);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Track Order"
        title="Live shipment tracking for your gemstone purchase"
        description="Follow the courier details, shipping dates, expected delivery, and current shipment stage from one elegant tracking screen."
        image="https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1400&q=80"
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Button variant="secondary" onClick={() => navigate('/my-orders')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to My Orders
        </Button>

        <div className="mt-6">
          {detailLoading || !selectedOrder ? (
            <OrderSkeleton />
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Truck className="h-4 w-4 text-gold-500" /> Shipment Details
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-ivory p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-500"><Hash className="h-4 w-4" /> Tracking Number</div>
                    <div className="mt-2 text-sm font-medium text-ink">{selectedOrder.trackingNumber ?? 'Pending'}</div>
                  </div>
                  <div className="rounded-2xl border border-border bg-ivory p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-500"><MapPinned className="h-4 w-4" /> Courier Name</div>
                    <div className="mt-2 text-sm font-medium text-ink">{selectedOrder.courierName ?? 'Not assigned'}</div>
                  </div>
                  <div className="rounded-2xl border border-border bg-ivory p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-500"><CalendarDays className="h-4 w-4" /> Shipment Date</div>
                    <div className="mt-2 text-sm font-medium text-ink">{selectedOrder.shipmentDate ?? 'Pending'}</div>
                  </div>
                  <div className="rounded-2xl border border-border bg-ivory p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-500"><CalendarDays className="h-4 w-4" /> Expected Delivery</div>
                    <div className="mt-2 text-sm font-medium text-ink">{selectedOrder.estimatedDelivery ?? 'Pending'}</div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-border bg-ivory p-4">
                  <div className="font-semibold text-ink">Current Shipment Status</div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {selectedOrder.status === 'cancelled'
                      ? 'This order was cancelled and will not continue through the delivery pipeline.'
                      : `The parcel is currently in the ${selectedOrder.status.replace(/_/g, ' ')} stage.`}
                  </p>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
                <OrderStatusTimeline status={selectedOrder.status} />
                <div className="mt-6 rounded-2xl border border-border bg-ivory p-4 text-sm text-slate-600">
                  Tracking updates refresh from your order record. If a courier number appears after dispatch, it will show here automatically.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
