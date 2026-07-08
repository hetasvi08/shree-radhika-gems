import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

const baseClassName =
  'w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition placeholder:text-slate-400 focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20';

export const TextField = (props: InputHTMLAttributes<HTMLInputElement>) => {
  return <input {...props} className={twMerge(baseClassName, props.className)} />;
};

export const TextArea = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  return <textarea {...props} className={twMerge(baseClassName, 'min-h-32', props.className)} />;
};
