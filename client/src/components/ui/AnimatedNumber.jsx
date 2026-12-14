import { useCountUp } from '../../hooks/useCountUp';
import { formatNumber, formatUZS } from '../../lib/format';

/** Summani 0 dan sanab ko'rsatadi. Ekran o'quvchilar uchun yakuniy qiymat alohida beriladi. */
export default function AnimatedNumber({ value, currency = true, className = '' }) {
  const current = useCountUp(value);
  const format = currency ? formatUZS : formatNumber;

  return (
    <span className={`tabular ${className}`}>
      <span aria-hidden="true">{format(current)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
