import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { TextField, TextArea } from '../components/ui/TextField';

export const ContactPage = () => (
  <div className="bg-white">
    <PageHero
      eyebrow="Contact"
      title="Speak with our gemstone team"
      description="Use the contact form, WhatsApp, email, or map directions to reach sales and support quickly."
      image="https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1400&q=80"
    />
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
      <div className="rounded-[1.75rem] border border-border bg-ivory p-8 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField placeholder="Name" />
          <TextField placeholder="Email" />
        </div>
        <TextField placeholder="Subject" className="mt-4" />
        <TextArea placeholder="Your inquiry" className="mt-4" />
        <Button className="mt-4">Send Message</Button>
      </div>
      <div className="space-y-4 rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
        <div className="rounded-[1.5rem] border border-border bg-ivory p-6">Google Maps embed area</div>
        <div className="rounded-[1.5rem] border border-border bg-ivory p-6">WhatsApp, email, and social media links</div>
      </div>
    </section>
  </div>
);
