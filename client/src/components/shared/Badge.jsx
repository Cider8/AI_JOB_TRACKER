import '../../styles/Badge.css';

const variants = {
  Applied: 'badge-applied',
  Interview: 'badge-interview',
  Offer: 'badge-offer',
  Rejected: 'badge-rejected',
  high: 'badge-high',
  mid: 'badge-mid',
  low: 'badge-low',
  neutral: 'badge-neutral',
};

export default function Badge({ children, variant = 'neutral', className = '' }) {
  const cls = variants[variant] || variants.neutral;
  return (
    <span className={`badge ${cls} ${className}`}>
      {children}
    </span>
  );
}
