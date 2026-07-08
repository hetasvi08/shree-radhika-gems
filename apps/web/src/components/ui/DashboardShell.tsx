import { ReactNode } from 'react';

export const DashboardShell = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => {
  return (
    <section className="bg-ivory py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="space-y-6">
          <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-500">Dashboard</p>
            <h1 className="font-display mt-3 text-4xl font-semibold text-ink">{title}</h1>
            <p className="mt-3 max-w-3xl text-slate-600">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
};
