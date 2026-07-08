import { useMemo, useState } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Expand, ShieldCheck, MapPin, Weight, Diamond, MessageCircle, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredProducts } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { ProductCard } from '../components/ui/ProductCard';
import { TextField, TextArea } from '../components/ui/TextField';
import { SectionTitle } from '../components/ui/SectionTitle';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import type { RootState } from '../store';

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const product = featuredProducts.find(p => p.slug === slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  const gallery = useMemo(
    () => [
      product.image,
      product.image,
      product.image
    ],
    [product.image]
  );
  const [activeImage, setActiveImage] = useState(gallery[0]);

  const handleBuyNow = () => {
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

  const handleWishlist = () => {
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
    <div className="bg-white">
      <PageHero
        eyebrow="Product Detail"
        title={product.title}
        description="Large image gallery, zoom support, specification table, certification details, inquiry form, and related gemstones for high-conversion product discovery."
        primaryAction={<Button onClick={handleBuyNow}><ShoppingBag className="mr-2 h-4 w-4" /> Buy Now</Button>}
        secondaryAction={
          <Button variant="secondary" onClick={handleWishlist}>
            <Heart className={`mr-2 h-4 w-4 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} /> 
            {isInWishlist ? 'In Wishlist' : 'Wishlist'}
          </Button>
        }
        image={activeImage}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm">
              <img src={activeImage} alt="Gemstone detail" className="h-[320px] w-full object-cover sm:h-[440px] lg:h-[560px]" />
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {gallery.map((src) => (
                <button key={src} type="button" onClick={() => setActiveImage(src)} className={`overflow-hidden rounded-[1rem] border sm:rounded-[1.5rem] ${activeImage === src ? 'border-gold-300 ring-2 ring-gold-300/20' : 'border-border'}`}>
                  <img src={src} alt="Thumbnail" className="h-20 w-full object-cover sm:h-28" />
                </button>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 rounded-[2rem] border border-border bg-ivory p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gold-700 shadow-sm">Certificate Verified</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">High Demand</span>
              <button type="button" className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                <Expand className="h-3.5 w-3.5" /> Zoom
              </button>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold-500">Product Detail</p>
              <h1 className="font-display mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">{product.title}</h1>
              <p className="mt-4 text-slate-600">Includes product video, zoom, treatment details, certificate data, and premium buyer support.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm text-slate-700 sm:gap-4 sm:grid-cols-4">
              {[
                { icon: MapPin, label: 'Origin', value: product.origin },
                { icon: Weight, label: 'Weight', value: `${product.caratWeight} ct` },
                { icon: Diamond, label: 'Shape', value: 'Oval' },
                { icon: ShieldCheck, label: 'Grade', value: product.certificationStatus }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-border bg-white p-4 shadow-sm">
                  <item.icon className="h-4 w-4 text-gold-500" />
                  <div className="mt-3 text-xs uppercase tracking-[0.28em] text-slate-500">{item.label}</div>
                  <div className="mt-2 font-semibold text-ink">{item.value}</div>
                </div>
              ))}
            </div>
            <div className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm">
              <div className="font-semibold text-ink">Product Specifications</div>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <div>Origin: {product.origin}</div>
                <div>Treatment: Heated</div>
                <div>Certificate: {product.certificationStatus}</div>
                <div>Availability: In stock</div>
                <div>Category: {product.category}</div>
                <div>Shape: Oval mixed cut</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>Inquiry Form</Button>
              <Button variant="secondary"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Inquiry</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
            <SectionTitle eyebrow="Certification" title="Documentation and authenticity built into the product story" description="Certificate data, QR verification, and origin details should be immediately visible for premium trust." />
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div>Certificate number, lab name, issue date, and verification status</div>
              <div>Authenticity guarantee and post-purchase support</div>
              <div>Shipment-ready certificate PDF and digital record access</div>
            </div>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
            <SectionTitle eyebrow="Inquiry Form" title="Request availability, pricing, or consultation" description="A short, high-conversion form for both retail and wholesale buyers." />
            <div className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField placeholder="Name" />
                <TextField placeholder="Email" />
              </div>
              <TextField placeholder="Phone or WhatsApp" />
              <TextArea placeholder="Tell us your use case, budget, or certificate request" />
              <Button className="w-full">Send Inquiry</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Related Gemstones" title="Complementary stones for comparison and upsell" description="A related products section keeps users engaged and supports discovery of adjacent options." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.filter(p => p.id !== product.id).map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>
    </div>
  );
};
