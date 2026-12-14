import { ChevronLeft, ChevronRight } from 'lucide-react';
import { currentMonth, formatMonth, shiftMonth } from '../../lib/format';

/**
 * Oy tanlagich: ← Dekabr 2026 →
 * Barcha brauzerlarda bir xil ko'rinadi (input[type=month] Safari/Firefox'da qo'llab-quvvatlanmaydi).
 */
export default function MonthSwitcher({ value, onChange, className = '' }) {
  const isCurrent = value === currentMonth();

  return (
    <div className={`glass inline-flex items-center rounded-xl p-1 shadow-card ${className}`} role="group" aria-label="Oy tanlash">
      <button type="button" className="btn-icon h-10 w-10" onClick={() => onChange(shiftMonth(value, -1))} aria-label="Oldingi oy">
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onChange(currentMonth())}
        disabled={isCurrent}
        className="min-h-[40px] min-w-[8.5rem] rounded-lg px-2 text-center text-sm font-semibold tabular transition-colors duration-300 enabled:hover:text-brand-2 disabled:cursor-default"
        aria-live="polite"
        title={isCurrent ? undefined : 'Joriy oyga qaytish'}
      >
        {formatMonth(value)}
      </button>
      <button type="button" className="btn-icon h-10 w-10" onClick={() => onChange(shiftMonth(value, 1))} aria-label="Keyingi oy">
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
