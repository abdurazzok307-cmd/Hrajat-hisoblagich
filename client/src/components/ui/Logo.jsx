import { motion } from 'framer-motion';
import { useId } from 'react';
import { EASE } from '../../lib/motion';

/** Ilova logotipi. `animated` — chiziq "chizilib" chiqadi (splash ekran uchun). */
export default function Logo({ size = 36, animated = false, withText = false, className = '' }) {
  const gradientId = useId();
  const draw = animated
    ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.8, ease: EASE, delay: 0.2 } }
    : {};

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgb(var(--brand-1))" />
            <stop offset=".5" stopColor="rgb(var(--brand-2))" />
            <stop offset="1" stopColor="rgb(var(--brand-3))" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill={`url(#${gradientId})`} />
        <motion.path
          d="M8 21.5l5-5 3.5 3.5L24 12.5"
          fill="none"
          stroke="rgb(var(--color-ink))"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw}
        />
        <motion.path
          d="M19.5 12.5H24V17"
          fill="none"
          stroke="rgb(var(--color-ink))"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...(animated && {
            initial: { pathLength: 0, opacity: 0 },
            animate: { pathLength: 1, opacity: 1 },
            transition: { duration: 0.3, ease: EASE, delay: 0.9 },
          })}
        />
      </svg>
      {withText && (
        <span className="font-display text-lg font-bold leading-none tracking-tight">
          Xarajat<span className="text-gradient">.uz</span>
        </span>
      )}
    </span>
  );
}
