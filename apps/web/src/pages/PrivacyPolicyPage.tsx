import { PageHero } from '../components/ui/PageHero';
import { SectionTitle } from '../components/ui/SectionTitle';

export const PrivacyPolicyPage = () => {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Privacy Policy"
        title="A clear explanation of how customer information is handled"
        description="We respect customer privacy and use information only to process orders, support consultations, and improve the buying experience."
        image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Data Use"
          title="Your information stays focused on service delivery"
          description="We collect only the details needed for communication, order fulfillment, and account support."
        />
        <div className="mt-10 space-y-6 rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm">
          <p className="text-sm leading-7 text-slate-600">We may use your name, contact information, and order history to support account activity and customer service requests.</p>
          <p className="text-sm leading-7 text-slate-600">Access is limited to operational use, and we do not sell customer data to third parties.</p>
          <p className="text-sm leading-7 text-slate-600">If you want your data reviewed or updated, contact the support team through the contact page.</p>
        </div>
      </section>
    </div>
  );
};
