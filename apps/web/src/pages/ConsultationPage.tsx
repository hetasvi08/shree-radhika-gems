import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { TextField, TextArea } from '../components/ui/TextField';
import { InfoCard } from '../components/ui/InfoCard';

export const ConsultationPage = () => (
  <div className="bg-white">
    <PageHero
      eyebrow="Consultation Booking"
      title="Premium gemstone consultations for retail and wholesale buyers"
      description="Book an appointment, choose video or WhatsApp consultation, and receive a timely response from the team."
      primaryAction={<Button>Book Appointment</Button>}
      secondaryAction={<Button variant="secondary">WhatsApp Consultation</Button>}
      image="https://images.unsplash.com/photo-1617627143751-54d7d90e7d2b?auto=format&fit=crop&w=1400&q=80"
    />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[1.75rem] border border-border bg-ivory p-8 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField placeholder="Full name" />
            <TextField placeholder="Email" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 mt-4">
            <TextField placeholder="Phone" />
            <TextField placeholder="Preferred mode" />
          </div>
          <TextField placeholder="Preferred date and time" className="mt-4" />
          <TextArea placeholder="Tell us your gemstone goal or budget" className="mt-4" />
          <Button className="mt-4">Confirm Booking</Button>
        </div>
        <div className="grid gap-4">
          <InfoCard title="Video Consultation" text="Private online gemstone review and recommendation." />
          <InfoCard title="WhatsApp Consultation" text="Fast mobile-first communication for international buyers." />
          <InfoCard title="Expert Matching" text="Astrology and buying guidance aligned to your needs." />
        </div>
      </div>
    </section>
  </div>
);
