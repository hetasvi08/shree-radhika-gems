import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { TextField } from '../components/ui/TextField';

export const CertificatePage = () => (
  <div className="bg-white">
    <PageHero
      eyebrow="Certificate Verification"
      title="Verify gemstone authenticity in seconds"
      description="Enter a certificate number to view status, gemstone details, origin, weight, PDF access, and QR validation."
      primaryAction={<Button>Verify Certificate</Button>}
      secondaryAction={<Button variant="secondary">Download Sample PDF</Button>}
      image="https://images.unsplash.com/photo-1504198266285-165a88c06b8f?auto=format&fit=crop&w=1400&q=80"
    />
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[1.75rem] border border-border bg-ivory p-8 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <TextField placeholder="Enter certificate number" />
          <Button className="px-8">Verify</Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            ['Certificate Status', 'Verified'],
            ['Gemstone Details', 'Certified Burmese Ruby'],
            ['Weight', '5.21 ct'],
            ['Origin', 'Myanmar']
          ].map(([label, value]) => (
            <div key={label} className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm">
              <div className="text-xs uppercase tracking-[0.28em] text-slate-500">{label}</div>
              <div className="mt-2 font-semibold text-ink">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);
