import { CheckCircle2, Clock3, Package, Truck, MapPinned, CircleX } from 'lucide-react';
import { motion } from 'framer-motion';
import { orderStatusLabelMap, orderStatusSteps, type OrderStatus } from '../../features/orders/orderUtils';

const stepMeta: Record<string, { icon: any; label: string }> = {
  pending: { icon: Clock3, label: 'Order Placed' },
  confirmed: { icon: CheckCircle2, label: 'Confirmed' },
  processing: { icon: Package, label: 'Packed' },
  packed: { icon: Package, label: 'Packed' },
  shipped: { icon: Truck, label: 'Shipped' },
  out_for_delivery: { icon: MapPinned, label: 'Out For Delivery' },
  delivered: { icon: CheckCircle2, label: 'Delivered' },
  cancelled: { icon: CircleX, label: 'Cancelled' }
};

interface OrderStatusTimelineProps {
  status: OrderStatus;
  compact?: boolean;
}

export const OrderStatusTimeline = ({ status, compact = false }: OrderStatusTimelineProps) => {
  const cancelled = status === 'cancelled';
  const activeIndex = cancelled ? 0 : orderStatusSteps.indexOf(status);
  const steps = cancelled ? ['pending', 'cancelled'] : orderStatusSteps.slice(0, activeIndex + 1);

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-500">Order Timeline</p>
          <h4 className="mt-1 font-display text-lg font-semibold text-ink">{orderStatusLabelMap[status]}</h4>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${cancelled ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
          Current Step
        </span>
      </div>

      <div className="space-y-3">
        {steps.map((step, index) => {
          const meta = stepMeta[step];
          const Icon = meta.icon;
          const isActive = step === status;
          const isCompleted = cancelled ? step === 'pending' : index < activeIndex;

          return (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="flex items-center gap-3"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-full border ${isActive ? 'border-gold-500 bg-gold-500 text-white' : isCompleted ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-border bg-white text-slate-400'}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className={`text-sm font-semibold ${isActive ? 'text-ink' : 'text-slate-600'}`}>{meta.label}</div>
                {isActive && (
                  <div className="text-xs text-slate-500">This is the current order stage.</div>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className="ml-auto h-10 w-px bg-border" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
