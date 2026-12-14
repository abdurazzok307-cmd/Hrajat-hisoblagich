import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/motion';

function Illustration() {
  return (
    <svg viewBox="0 0 160 120" className="card-media h-28 w-36" aria-hidden="true">
      <defs>
        <linearGradient id="empty-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgb(var(--brand-1))" />
          <stop offset="1" stopColor="rgb(var(--brand-3))" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="108" rx="52" ry="6" fill="rgb(var(--color-fg) / 0.06)" />
      <rect x="30" y="34" width="100" height="66" rx="14" fill="url(#empty-g)" opacity="0.18" />
      <rect x="30" y="28" width="100" height="66" rx="14" fill="rgb(var(--color-surface))" stroke="url(#empty-g)" strokeWidth="2" />
      <rect x="98" y="50" width="32" height="22" rx="8" fill="url(#empty-g)" opacity="0.9" />
      <circle cx="109" cy="61" r="4" fill="rgb(var(--color-surface))" />
      <rect x="44" y="46" width="36" height="6" rx="3" fill="rgb(var(--color-fg) / 0.12)" />
      <rect x="44" y="60" width="24" height="6" rx="3" fill="rgb(var(--color-fg) / 0.08)" />
      <path d="M128 18l2.5 5.5L136 26l-5.5 2.5L128 34l-2.5-5.5L120 26l5.5-2.5z" fill="url(#empty-g)" />
      <path d="M26 14l1.6 3.4L31 19l-3.4 1.6L26 24l-1.6-3.4L21 19l3.4-1.6z" fill="url(#empty-g)" opacity="0.7" />
    </svg>
  );
}

/** Bo'sh holat: illyustratsiya + sarlavha + matn + harakat tugmasi */
export default function EmptyState({ title, description, action, compact = false }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className={`group flex flex-col items-center text-center ${compact ? 'py-8' : 'px-4 py-12 sm:py-16'}`}
    >
      <Illustration />
      <h3 className="mt-6 text-lg font-semibold">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}
