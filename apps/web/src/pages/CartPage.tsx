import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';
import type { RootState } from '../store';
import { useCurrency } from '../lib/currency';

export const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { formatPrice } = useCurrency();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 500 : 0;
  const tax = subtotal * 0.18;
  const grandTotal = subtotal + shipping + tax;

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    dispatch(updateQuantity({ id, quantity: newQuantity }));
  };

  const handleRemoveItem = (id: string) => {
    dispatch(removeFromCart(id));
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] border border-border bg-white p-8 text-center shadow-sm">
          <h1 className="font-display text-4xl font-semibold text-ink">Your Cart is Empty</h1>
          <p className="mt-4 text-slate-600">Add some beautiful gemstones to get started.</p>
          <Link to="/products">
            <Button className="mt-6">Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
          <h1 className="font-display text-4xl font-semibold text-ink">Shopping Cart</h1>
          <p className="mt-4 text-slate-600">Update quantity, remove items, or proceed to checkout.</p>
          
          <div className="mt-6 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-[1.5rem] border border-border bg-ivory p-4">
                <Link to={`/products/${item.slug}`} className="shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-24 rounded-xl object-cover hover:opacity-90 transition"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/products/${item.slug}`} className="hover:underline">
                      <h3 className="font-semibold text-ink">{item.title}</h3>
                    </Link>
                    <p className="text-sm text-slate-600">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-2 py-1">
                      <button
                        type="button"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-slate-100 rounded"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-slate-100 rounded"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-ink">{formatPrice(item.price * item.quantity)}</div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="mt-1 text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
                      >
                        <Trash2 className="h-3 w-3" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
          <div className="font-semibold text-ink">Order Summary</div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold text-ink">
              <span>Grand Total</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
          </div>
          <Link to="/checkout" className="block">
            <Button className="mt-6 w-full">Proceed to Checkout</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
