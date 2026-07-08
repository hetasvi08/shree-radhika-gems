import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { TextField, TextArea } from '../components/ui/TextField';
import { InfoCard } from '../components/ui/InfoCard';

export const AstrologyPage = () => (
  <div className="bg-white">
    <PageHero
      eyebrow="Astrology Recommendation Tool"
      title="Find the right gemstone with consultation-friendly guidance"
      description="Input date of birth, zodiac sign, and purpose to receive recommended gemstones and matching product suggestions."
      primaryAction={<Button>Get Recommendations</Button>}
      secondaryAction={<Button variant="secondary">Consult an Expert</Button>}
      image="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=1400&q=80"
    />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[1.75rem] border border-border bg-ivory p-8 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField placeholder="Date of Birth" />
            <TextField placeholder="Zodiac Sign" />
          </div>
          <TextField placeholder="Purpose" className="mt-4" />
          <TextArea placeholder="Any budget, preference, or life goal context" className="mt-4" />
          <Button className="mt-4">Recommend Gemstones</Button>
        </div>
        <div className="grid gap-4">
          <InfoCard title="Recommended Gemstone" text="Blue Sapphire for clarity, discipline, and focused execution." />
          <InfoCard title="Secondary Option" text="Yellow Sapphire for prosperity-oriented consultations." />
          <InfoCard title="Suggested Products" text="Curated product matches shown with certificate and origin details." />
        </div>
      </div>
    </section>
  </div>
);
