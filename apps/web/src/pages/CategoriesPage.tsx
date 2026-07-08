import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { SectionTitle } from '../components/ui/SectionTitle';
import { gemstoneCategories } from '../data/mockData';

export const CategoriesPage = () => {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Gemstone Categories"
        title="Explore every gemstone category in one premium catalog"
        description="Browse the full family of gemstones we feature across the site, from classic astrological stones to collector-focused luxury pieces."
        image="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1400&q=80"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="All Categories"
          title="A complete view of the gemstone collection"
          description="Each category card links back into the product catalog so buyers can move from browsing to purchase with fewer clicks."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {gemstoneCategories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-luxury"
            >
              <div className="relative">
                <img src={category.image} alt={category.name} className="h-56 w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-ink">{category.name}</h3>
                  <span className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
                    {category.itemCount ?? 'View'}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink transition group-hover:text-gold-700">
                  Browse category <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};