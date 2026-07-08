import { PageHero } from '../components/ui/PageHero';
import { SectionTitle } from '../components/ui/SectionTitle';

export const ShippingReturnsPage = () => {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Shipping & Returns"
        title="Secure worldwide shipping with clear return guidance"
        description="We ship insured gemstone orders across major international markets and keep our return and inspection process transparent for every buyer."
        image="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Delivery"
          title="How your order moves from confirmation to delivery"
          description="Each shipment is packed securely, documented carefully, and shared with tracking so international buyers know what to expect."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">Processing</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Orders are prepared after payment confirmation and quality checks are completed.</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">Shipping</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Insured shipping is arranged based on destination, gemstone value, and delivery urgency.</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">Returns</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Please contact support promptly if an issue arises so we can review eligibility and next steps.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
