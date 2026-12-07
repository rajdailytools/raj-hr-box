import React from 'react';

export const inputClass =
  'w-full h-11 px-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700/90 text-sm text-[#172033] dark:text-slate-100 placeholder:text-[#68738A]/80 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0C1224] focus:border-[#3157D5] dark:focus:border-[#7C9BFF] focus:outline-none transition-colors';

export const textareaClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700/90 text-sm text-[#172033] dark:text-slate-100 placeholder:text-[#68738A]/80 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0C1224] focus:border-[#3157D5] dark:focus:border-[#7C9BFF] focus:outline-none transition-colors resize-y';

interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, hint, required, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5"
      >
        {label}
        {required && <span className="text-rose-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-[#68738A] dark:text-slate-400">{hint}</p>}
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  subtext?: string;
  tone?: 'default' | 'primary' | 'teal' | 'purple' | 'amber' | 'rose';
}

export function MetricCard({ label, value, subtext, tone = 'default' }: MetricCardProps) {
  const valueColor: Record<NonNullable<MetricCardProps['tone']>, string> = {
    default: 'text-[#101B3D] dark:text-white',
    primary: 'text-[#3157D5] dark:text-[#7C9BFF]',
    teal: 'text-[#0E9F8E] dark:text-[#2DD4BF]',
    purple: 'text-[#7655D9] dark:text-[#A892F8]',
    amber: 'text-amber-600 dark:text-amber-400',
    rose: 'text-rose-600 dark:text-rose-400',
  };

  return (
    <div className="bg-[#F7F8FC] dark:bg-[#0C1224] rounded-xl border border-slate-200/80 dark:border-slate-800 p-4">
      <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">{label}</p>
      <p className={`mt-1.5 text-2xl font-display font-bold tabular-nums tracking-tight ${valueColor[tone]}`}>
        {value}
      </p>
      {subtext && <p className="mt-1 text-xs text-[#68738A] dark:text-slate-400">{subtext}</p>}
    </div>
  );
}
