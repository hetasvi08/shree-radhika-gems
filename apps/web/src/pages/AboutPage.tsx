import { SectionTitle } from '../components/ui/SectionTitle';
import { PageHero } from '../components/ui/PageHero';
import { InfoCard } from '../components/ui/InfoCard';

export const AboutPage = () => (
  <div className="bg-white">
    <PageHero
      eyebrow="About Us"
      title="A gemstone house built on authenticity, precision, and global client trust"
      description="Shree Radhika Gems combines curated sourcing, certification discipline, and premium service standards for both B2C and B2B buyers."
      image="https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1400&q=80"
    />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Brand Story" title="Craftsmanship and credibility at every stage" description="Our mission, vision, and manufacturing process are designed to deliver a luxury buying journey with complete gemstone transparency." />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <InfoCard title="Company Story" text="A heritage-focused gemstone business serving collectors, astrologers, jewelry designers, and wholesale dealers." />
        <InfoCard title="Mission & Vision" text="To set a global benchmark in certified gemstone commerce through trust-led design and service excellence." />
        <InfoCard title="Certification Process" text="Lab verification, origin documentation, and careful packaging define our quality workflow." />
      </div>
    </section>
  </div>
);
