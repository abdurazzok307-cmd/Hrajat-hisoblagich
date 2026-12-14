import { motion } from 'framer-motion';
import { useId } from 'react';
import { EASE } from '../../lib/motion';

/** Radio-guruh ko'rinishidagi tanlagich; faol fon silliq siljiydi. */
export default function SegmentedControl({ options, value, onChange, label, className = '' }) {
  const groupId = useId();

  return (
    <div role="radiogroup" aria-label={label} className={`flex rounded-xl bg-fg/[0.06] p-1 ${className}`}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => {
              if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
              e.preventDefault();
              const i = options.findIndex((o) => o.value === value);
              const next = options[(i + (e.key === 'ArrowRight' ? 1 : -1) + options.length) % options.length];
              onChange(next.value);
              e.currentTarget.parentElement.querySelectorAll('[role=radio]')[options.indexOf(next)]?.focus();
            }}
            tabIndex={active ? 0 : -1}
            className={`relative flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors duration-300 ${
              active ? 'text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${groupId}-pill`}
                className="absolute inset-0 rounded-lg bg-surface shadow-card"
                transition={{ duration: 0.3, ease: EASE }}
                aria-hidden="true"
              />
            )}
            <span className="relative flex items-center gap-2">
              {opt.icon && <opt.icon className={`h-4 w-4 ${opt.iconClass ?? ''}`} aria-hidden="true" />}
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
