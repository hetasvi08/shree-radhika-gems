import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';

export const CheckoutPage = () => (
  <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
        <h1 className="font-display text-4xl font-semibold text-ink">Checkout</h1>
        <p className="mt-4 text-slate-600">Address selection, tax, shipping, coupon application, and payment methods are organized for smooth conversion.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField placeholder="Full name" />
          <TextField placeholder="Phone" />
          <TextField placeholder="Shipping address" className="sm:col-span-2" />
          <TextField placeholder="City" />
          <TextField placeholder="Postal code" />
        </div>
      </div>
      <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
        <div className="font-semibold text-ink">Payment Method</div>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div>Razorpay</div>
          <div>Stripe</div>
          <div>PayPal</div>
          <div>COD</div>
        </div>
        <Button className="mt-6 w-full">Place Order</Button>
      </div>
    </div>
  </div>
);
