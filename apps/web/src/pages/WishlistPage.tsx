import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ShoppingBag as ShoppingBagIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { removeFromWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../store';
import { useCurrency } from '../lib/currency';

export const WishlistPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const user = useSelector((state: RootState) => state.auth.user);
  const { formatPrice } = useCurrency();

  const handleRemoveFromWishlist = (id: string) => {
    dispatch(removeFromWishlist(id));
  };

  const handleMoveToCart = (item: any) => {
    dispatch(addToCart({
      id: item.id,
      title: item.title,
      price: item.salePrice ?? item.price,
      quantity: 1,
      image: item.image,
      slug: item.slug
    }));
    dispatch(removeFromWishlist(item.id));
    navigate('/cart');
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] border border-border bg-white p-8 text-center shadow-sm">
          <Heart className="mx-auto h-16 w-16 text-slate-300" />
          <h1 className="font-display mt-4 text-4xl font-semibold text-ink">Login Required</h1>
          <p className="mt-4 text-slate-600">Please log in to view and manage your wishlist.</p>
          <Button className="mt-6">Login to Continue</Button>
        </div>
      </div>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] border border-border bg-white p-8 text-center shadow-sm">
          <Heart className="mx-auto h-16 w-16 text-slate-300" />
          <h1 className="font-display mt-4 text-4xl font-semibold text-ink">Your Wishlist is Empty</h1>
          <p className="mt-4 text-slate-600">Save your favorite gemstones for later.</p>
          <Link to="/products">
            <Button className="mt-6">Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-ink">My Wishlist</h1>
        <p className="mt-4 text-slate-600">{wishlistItems.length} items saved</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {wishlistItems.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-sm">
            <Link to={`/products/${item.slug}`} className="block relative">
              <img
                src={item.image}
                alt={item.title}
                className="h-60 w-full object-cover"
              />
            </Link>
            <div className="p-5">
              <Link to={`/products/${item.slug}`} className="block">
                <h3 className="font-display text-xl font-semibold text-ink hover:text-gold-500 transition">
                  {item.title}
                </h3>
              </Link>
              <p className="mt-1 text-sm text-slate-500">
                {item.category} · {item.origin}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-gold-700">
                  {item.caratWeight} ct
                </div>
                <div className="text-lg font-semibold text-ink">
                  {formatPrice(item.salePrice ?? item.price)}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button
                  variant="primary"
                  className="flex-1 px-3 py-2 text-xs"
                  onClick={() => handleMoveToCart(item)}
                >
                  <ShoppingBagIcon className="mr-2 h-3.5 w-3.5" /> Add to Cart
                </Button>
                <Button
                  variant="secondary"
                  className="px-3 py-2 text-xs"
                  onClick={() => handleRemoveFromWishlist(item.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
