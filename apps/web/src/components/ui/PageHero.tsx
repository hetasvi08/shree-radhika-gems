import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const PageHero = ({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  image
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  image?: string;
}) => {
  return (
    <section className="border-b border-border bg-luxury-gradient">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-500 sm:text-sm sm:tracking-[0.35em]">{eyebrow}</p>
          <h1 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{description}</p>
          <div className="flex flex-wrap gap-3">
            {primaryAction}
            {secondaryAction}
          </div>
        </motion.div>
        {image ? (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.05 }}>
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-luxury">
              <img src={image} alt={title} className="h-[260px] w-full object-cover sm:h-[360px] lg:h-full lg:min-h-[380px]" />
            </div>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
};
