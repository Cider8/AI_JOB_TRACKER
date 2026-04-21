const variants = {
  Applied: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
  Interview: 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100',
  Offer: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100',
  Rejected: 'bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-100',
  high: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
  mid: 'bg-amber-500/20 text-amber-800 dark:text-amber-200',
  low: 'bg-rose-500/20 text-rose-700 dark:text-rose-300',
  neutral: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
};

export default function Badge({ children, variant = 'neutral', className = '' }) {
  const cls = variants[variant] || variants.neutral;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cls} ${className}`}
    >
      {children}
    </span>
  );
}
