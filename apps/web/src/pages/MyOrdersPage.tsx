import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { OrderCard } from '../components/orders/OrderCard';
import { CancelOrderDialog } from '../components/orders/CancelOrderDialog';
import { OrderEmptyState } from '../components/orders/OrderEmptyState';
import { OrderSkeleton } from '../components/orders/OrderSkeleton';
import { loadMyOrders, cancelOrder as cancelOrderThunk, reorderOrder as reorderOrderThunk, type Order } from '../features/orders/ordersSlice';
import { addToCart } from '../features/cart/cartSlice';
import { fetchInvoiceBlob } from '../services/ordersApi';
import type { AppDispatch, RootState } from '../store';
import { canCancelOrder } from '../features/orders/orderUtils';

export const MyOrdersPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { items, listLoading, actionLoading, error, totalPages, page } = useSelector((state: RootState) => state.orders);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'all' | Order['status']>('all');
  const [sort, setSort] = useState<'latest' | 'oldest' | 'highest' | 'lowest'>('latest');
  const [currentPage, setCurrentPage] = useState(1);
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null);
  const [showOnlyWithItems, setShowOnlyWithItems] = useState(false);

  const query = useMemo(() => ({
    search,
    status,
    sort,
    page: currentPage,
    limit: 6
  }), [search, status, sort, currentPage]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatch(loadMyOrders(query));
    }, 250);

    return () => window.clearTimeout(timer);
  }, [dispatch, query]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const visibleOrders = useMemo(() => {
    return showOnlyWithItems ? items.filter((order) => order.items.length > 0) : items;
  }, [items, showOnlyWithItems]);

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
        toast(`Some items were skipped because they are unavailable.`, { icon: '⚠️' });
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
      dispatch(loadMyOrders(query));
    } catch {
      toast.error('Unable to cancel this order.');
    }
  };

  const openDetails = (orderId: string) => navigate(`/my-orders/${orderId}`);
  const openTracking = (orderId: string) => navigate(`/my-orders/${orderId}/track`);

  const canPaginate = totalPages > 1;

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="My Orders"
        title="Track, manage, and reorder your gemstone purchases"
        description="Review every order with timeline updates, invoice downloads, shipment tracking, and secure cancellation when allowed."
        image="https://images.unsplash.com/photo-1515562141207-7a88fb7d8bfb?auto=format&fit=crop&w=1400&q=80"
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] border border-border bg-ivory p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr_0.6fr_0.6fr]">
            <label className="flex items-center gap-3 rounded-full border border-border bg-white px-4 py-3 text-slate-500 shadow-sm">
              <Search className="h-4 w-4" />
              <input
                value={search}
                onChange={(event) => {
                  setCurrentPage(1);
                  setSearch(event.target.value);
                }}
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-400"
                placeholder="Search by order ID or product name"
              />
            </label>

            <select
              value={status}
              onChange={(event) => {
                setCurrentPage(1);
                setStatus(event.target.value as typeof status);
              }}
              className="rounded-full border border-border bg-white px-4 py-3 text-sm text-ink outline-none shadow-sm"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="processing">Processing</option>
              <option value="packed">Packed</option>
              <option value="shipped">Shipped</option>
              <option value="out_for_delivery">Out For Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={sort}
              onChange={(event) => {
                setCurrentPage(1);
                setSort(event.target.value as typeof sort);
              }}
              className="rounded-full border border-border bg-white px-4 py-3 text-sm text-ink outline-none shadow-sm"
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>

            <Button variant="secondary" className="w-full" onClick={() => setShowOnlyWithItems((value) => !value)}>
              <SlidersHorizontal className="mr-2 h-4 w-4" /> {showOnlyWithItems ? 'Show All' : 'Filter With Items'}
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          <div>
            Showing <span className="font-semibold text-ink">{visibleOrders.length}</span> order{visibleOrders.length !== 1 ? 's' : ''}
          </div>
          <div className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
            Page {page} of {totalPages}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {listLoading ? (
            Array.from({ length: 3 }).map((_, index) => <OrderSkeleton key={index} />)
          ) : visibleOrders.length === 0 ? (
            <OrderEmptyState />
          ) : (
            visibleOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewDetails={openDetails}
                onDownloadInvoice={(orderId) => downloadInvoice(orderId, order.invoiceNumber)}
                onCancel={setCancelTarget}
                onReorder={handleReorder}
                onTrack={openTracking}
              />
            ))
          )}
        </div>

        {canPaginate && (
          <div className="mt-8 flex items-center justify-between rounded-[1.5rem] border border-border bg-white p-4 shadow-sm">
            <Button variant="secondary" onClick={() => setCurrentPage((value) => Math.max(value - 1, 1))} disabled={currentPage <= 1 || listLoading}>
              <ChevronLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            <div className="text-sm text-slate-600">
              Page <span className="font-semibold text-ink">{currentPage}</span> of {totalPages}
            </div>
            <Button variant="secondary" onClick={() => setCurrentPage((value) => Math.min(value + 1, totalPages))} disabled={currentPage >= totalPages || listLoading}>
              Next <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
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
