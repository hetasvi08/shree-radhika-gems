import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { PackageSearch } from 'lucide-react';

export const OrderEmptyState = () => {
  return (
    <div className="rounded-[2rem] border border-border bg-white px-6 py-14 text-center shadow-sm sm:px-10">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-ivory text-gold-600">
        <PackageSearch className="h-10 w-10" />
      </div>
      <h2 className="mt-6 font-display text-3xl font-semibold text-ink">You haven't placed any orders yet.</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
        Once you place an order, it will appear here with tracking, invoice download, reorder, and cancellation options.
      </p>
      <Link to="/products">
        <Button className="mt-6">Continue Shopping</Button>
      </Link>
    </div>
  );
};
