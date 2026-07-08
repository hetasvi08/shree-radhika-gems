import { PageHero } from '../components/ui/PageHero';
import { SectionTitle } from '../components/ui/SectionTitle';

export const PaymentOptionsPage = () => {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Payment Options"
        title="Flexible and secure payment methods for global buyers"
        description="We support a premium checkout experience with trusted payment methods and guidance for high-value gemstone orders."
        image="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Checkout"
          title="Choose the payment path that fits your order"
          description="For larger or wholesale purchases, our team can help coordinate the best payment method and invoicing flow."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {['Card Payments', 'Bank Transfer', 'Digital Wallets', 'Wholesale Invoicing'].map((item) => (
            <div key={item} className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-ink">{item}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">Available options may vary by region, order value, and verification requirements.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
