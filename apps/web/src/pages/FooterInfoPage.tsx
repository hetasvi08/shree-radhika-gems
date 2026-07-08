import { PageHero } from '../components/ui/PageHero';

type FooterInfoPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
};

export const FooterInfoPage = ({ eyebrow, title, description, points }: FooterInfoPageProps) => {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] border border-border bg-ivory p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-3xl font-semibold text-ink">{title}</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
          <div className="mt-8 grid gap-4">
            {points.map((point) => (
              <div key={point} className="rounded-[1.25rem] border border-border bg-white p-5 text-sm leading-7 text-slate-600 shadow-sm">
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
