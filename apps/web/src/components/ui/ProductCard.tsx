import { Eye, MessageCircle, ShieldCheck, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from './Button';
import type { ProductCard as ProductCardType } from '../../types';
import { addToCart } from '../../features/cart/cartSlice';
import { toggleWishlist } from '../../features/wishlist/wishlistSlice';
import type { RootState } from '../../store';
import { useCurrency } from '../../lib/currency';

export const ProductCard = ({ product }: { product: ProductCardType }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const { formatPrice } = useCurrency();
  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock !== undefined && product.stock <= 0) {
      alert('This product is currently out of stock.');
      return;
    }
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.salePrice ?? product.price,
      quantity: 1,
      image: product.image,
      slug: product.slug
    }));
    navigate('/cart');
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add WhatsApp functionality here
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      alert('Please log in to use the wishlist feature.');
      return;
    }
    dispatch(toggleWishlist({
      id: product.id,
      title: product.title,
      price: product.price,
      salePrice: product.salePrice,
      image: product.image,
      slug: product.slug,
      category: product.category,
      origin: product.origin,
      caratWeight: product.caratWeight
    }));
  };

  return (
    <Link to={`/products/${product.slug}`} className="block">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2 }}
        className="group overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-luxury"
      >
      <div className="relative overflow-hidden">
        <img src={product.image} alt={product.title} className="h-60 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72" />
        <div className="absolute left-4 top-4 flex gap-2">
          {product.badge ? (
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">{product.badge}</span>
          ) : null}
          <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur">Certificate</span>
        </div>
        <button
          type="button"
          onClick={handleWishlist}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow-sm backdrop-blur transition hover:scale-110"
        >
          <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
        </button>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-3 opacity-100 transition sm:p-4 sm:opacity-0 sm:group-hover:opacity-100">
          <div className="flex items-center gap-2">
            <Button variant="primary" className="px-3 py-2 text-xs sm:px-4" onClick={handleBuyNow}>
              <ShoppingBag className="mr-2 h-3.5 w-3.5" /> Buy Now
            </Button>
            <Button variant="secondary" className="px-3 py-2 text-xs bg-white/95 sm:px-4" onClick={handleWhatsApp}>
              <MessageCircle className="mr-2 h-3.5 w-3.5" /> WhatsApp
            </Button>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{product.title}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {product.category} · {product.origin}
            </p>
          </div>
          <div className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-gold-700">
            {product.caratWeight} ct
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> {product.certificationStatus}
          </span>
          <span className="text-lg font-semibold text-ink">{formatPrice(product.salePrice ?? product.price)}</span>
        </div>
      </div>
    </motion.article>
    </Link>
  );
};
