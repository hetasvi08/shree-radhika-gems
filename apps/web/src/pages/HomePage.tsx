import { ArrowRight, CheckCircle2, Globe2, MessageSquareQuote, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredProducts, gemstoneCategories, testimonials, trustBadges, worldwideShipping, faqItems, instagramGallery, blogPosts } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';
import { ProductCard } from '../components/ui/ProductCard';
import { PageHero } from '../components/ui/PageHero';
import { InfoCard } from '../components/ui/InfoCard';
import hero from '../img/hero.jfif';
export const HomePage = () => {
  return (
    <div>
      <PageHero
        eyebrow="Luxury Gemstone House"
        title="Certified gemstones for international buyers who expect elegance, clarity, and trust."
        description="Shree Radhika Gems serves clients across the USA, UK, Europe, UAE, Australia, and Canada with premium gemstones, consultation-led buying, and wholesale-ready service."
        primaryAction={<Button>Explore Collections <ArrowRight className="ml-2 h-4 w-4" /></Button>}
        secondaryAction={<Button variant="secondary">Book Consultation</Button>}
        image={hero}
      />

      <section className="mx-auto -mt-6 max-w-7xl px-4 sm:-mt-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {trustBadges.map((badge) => (
            <div key={badge} className="rounded-2xl border border-border bg-white px-4 py-3 text-center text-xs font-medium text-ink shadow-sm sm:rounded-full sm:text-sm">
              {badge}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-4">
          {[
            { title: 'Certified Gemstones', text: 'Lab-verified inventory with certificate references and authenticity checks.', icon: ShieldCheck },
            { title: 'Worldwide Shipping', text: 'Insured delivery to North America, Europe, the Middle East, and Oceania.', icon: Globe2 },
            { title: 'Secure Payments', text: 'High-trust checkout flows with major gateways and COD support where applicable.', icon: CheckCircle2 },
            { title: 'Expert Consultation', text: 'Personal buying support for astrology, gifting, and wholesale sourcing.', icon: MessageSquareQuote }
          ].map(({ title, text, icon: Icon }) => (
            <InfoCard key={title} title={title} text={text} icon={<Icon className="h-6 w-6 text-gold-500" />} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Featured Collections" title="Premium stones presented like a luxury jewelry brand" description="Large imagery, subtle shadows, certificate emphasis, and quick inquiry actions convert both B2C and B2B buyers." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionTitle eyebrow="Gemstone Families" title="The core collections international buyers request most" description="A clean category experience that works for astrology, retail, collectors, and wholesale procurement." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gemstoneCategories.map((category) => (
            <motion.div key={category.name} whileHover={{ y: -4 }} className="overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-sm">
              <img src={category.image} alt={category.name} className="h-48 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-2xl font-semibold text-ink">{category.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold-500">Worldwide Shipping</p>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">International logistics designed for premium buyers</h2>
            <p className="text-slate-600">We prioritise secure packaging, clear transit expectations, and buyer confidence across the USA, UK, Europe, UAE, Australia, and Canada.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {worldwideShipping.map((region) => (
              <div key={region.country} className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm">
                <div className="font-semibold text-ink">{region.country}</div>
                <div className="mt-2 text-sm text-slate-600">Delivery window: {region.delivery}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionTitle eyebrow="Testimonials" title="Trusted by collectors, consultants, and wholesalers" description="A premium brand experience should be backed by visible trust and repeat buyer satisfaction." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
              <Star className="h-5 w-5 text-gold-500" />
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
              <footer className="mt-6 text-sm">
                <div className="font-semibold text-ink">{item.name}</div>
                <div className="text-slate-500">{item.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-border bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold-500">Consultation Booking</p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-ink">Speak with a gemstone expert before you buy</h2>
            <p className="mt-4 text-slate-600">Book video, WhatsApp, or phone consultation for astrology matching, wholesale sourcing, and premium gemstone selection.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>Book Appointment</Button>
              <Button variant="secondary">WhatsApp Consultation</Button>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              { title: 'Premium Packaging', text: 'Elegant presentation boxes and secure transit.' },
              { title: 'Authenticity Support', text: 'Certificate references and verification help.' },
              { title: 'Fast Response', text: 'Quick assistance for retail and wholesale inquiries.' }
            ].map((item) => (
              <InfoCard key={item.title} title={item.title} text={item.text} icon={<Sparkles className="h-6 w-6 text-gold-500" />} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Instagram Gallery" title="Editorial gemstone imagery for a global audience" description="Photography-led content reinforces trust, luxury positioning, and social proof." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {instagramGallery.map((src) => (
              <img key={src} src={src} alt="Instagram gallery" className="h-64 w-full rounded-[1.5rem] object-cover shadow-sm" />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionTitle eyebrow="Latest Blogs" title="Educational content that supports SEO and buyer confidence" description="Articles designed for gemstone education, buying advice, and search visibility across international markets." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="rounded-[1.5rem] border border-border bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-gold-500">{post.category}</div>
              <h3 className="font-display mt-3 text-2xl font-semibold text-ink">{post.title}</h3>
              <p className="mt-3 text-sm text-slate-600">Helping customers understand gemstones before they enquire or purchase.</p>
              <div className="mt-4 text-xs uppercase tracking-[0.28em] text-slate-500">{post.readTime}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="FAQ" title="Quick answers for international buyers" description="Reduced friction improves conversions for both inquiries and checkout flows." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {faqItems.map((item) => (
            <div key={item.question} className="rounded-[1.5rem] border border-border bg-white p-6 shadow-sm">
              <div className="font-semibold text-ink">{item.question}</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
