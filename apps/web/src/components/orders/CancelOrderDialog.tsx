import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';

interface CancelOrderDialogProps {
  open: boolean;
  loading?: boolean;
  orderNumber?: string;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export const CancelOrderDialog = ({ open, loading = false, orderNumber, onClose, onConfirm }: CancelOrderDialogProps) => {
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    onConfirm(reason.trim());
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="w-full max-w-lg rounded-[1.75rem] border border-border bg-white p-6 shadow-luxury"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-500">Cancel Order</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{orderNumber ? `Order ${orderNumber}` : 'Cancel this order?'}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Cancellation is only allowed before the order ships. Please tell us why you want to cancel.</p>
              </div>
              <button type="button" onClick={onClose} className="rounded-full p-2 text-slate-500 transition hover:bg-ivory hover:text-ink" aria-label="Close cancel dialog">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-ink">Cancellation reason</label>
              <textarea
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
                placeholder="Tell us why you want to cancel this order"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button variant="secondary" className="w-full sm:w-auto" onClick={onClose}>
                Keep Order
              </Button>
              <Button className="w-full sm:w-auto bg-red-600 hover:bg-red-700" onClick={handleConfirm} disabled={loading || !reason.trim()}>
                {loading ? 'Cancelling...' : 'Confirm Cancellation'}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
