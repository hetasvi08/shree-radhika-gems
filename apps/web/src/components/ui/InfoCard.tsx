import type { ReactNode } from 'react';

export const InfoCard = ({ title, text, icon }: { title: string; text: string; icon?: ReactNode }) => (
  <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
    {icon ? <div className="mb-4">{icon}</div> : null}
    <div className="font-display text-2xl font-semibold text-ink">{title}</div>
    <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
  </div>
);
