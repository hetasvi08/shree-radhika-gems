import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredProducts } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { ProductCard } from '../components/ui/ProductCard';
import { TextField } from '../components/ui/TextField';

export const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search')?.trim().toLowerCase() ?? '';
  const selectedCategory = searchParams.get('category')?.trim().toLowerCase() ?? '';

  const products = useMemo(() => {
    return featuredProducts.filter((product) => {
      const matchesSearch =
        !searchTerm ||
        product.title.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.origin.toLowerCase().includes(searchTerm);

      const matchesCategory = !selectedCategory || product.category.toLowerCase() === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Product Listing"
        title="Browse certified gemstone inventory with luxury-level presentation"
        description="Advanced filters, quick inquiry actions, certificate badges, and search-first UX for international gemstone buyers."
        primaryAction={<Button><Sparkles className="mr-2 h-4 w-4" /> Featured Stones</Button>}
        secondaryAction={<Button variant="secondary"><Search className="mr-2 h-4 w-4" /> Search</Button>}
        image="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[1.5rem] border border-border bg-ivory p-4 shadow-sm sm:rounded-[1.75rem] sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
            <TextField placeholder="Search gemstone, origin, or certificate" value={searchTerm} readOnly />
            <TextField placeholder="Price range" />
            <TextField placeholder="Certification" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button variant="secondary" className="w-full"><SlidersHorizontal className="mr-2 h-4 w-4" /> Filters</Button>
              <Button className="w-full"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp</Button>
            </div>
          </div>
          {(searchTerm || selectedCategory) && (
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="font-medium text-ink">Showing results for:</span>
              {searchTerm && <span className="rounded-full bg-white px-3 py-1 text-ink shadow-sm">Search: {searchTerm}</span>}
              {selectedCategory && <span className="rounded-full bg-white px-3 py-1 text-ink shadow-sm">Category: {selectedCategory}</span>}
            </div>
          )}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </section>
    </div>
  );
};
