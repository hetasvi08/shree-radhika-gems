import { PageHero } from '../components/ui/PageHero';
import { SectionTitle } from '../components/ui/SectionTitle';

export const TermsPage = () => {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Terms of Service"
        title="Simple terms for using the Shree Radhika Gems website"
        description="These terms explain the basic expectations for browsing, inquiry handling, and placing gemstone orders through our platform."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Usage"
          title="Browse responsibly and contact us when you need assistance"
          description="By using the site, you agree to follow our standard ordering and communication policies."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">Website Use</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Content is provided for browsing, inquiry, and purchase support purposes.</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">Orders</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Order placement depends on stock availability, verification, and payment confirmation.</p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">Support</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">If terms need clarification, our team can walk you through the process before purchase.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
