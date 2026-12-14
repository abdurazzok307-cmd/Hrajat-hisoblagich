import { ArrowDownLeft, ArrowUpRight, CalendarRange, Layers, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import { currentMonth } from '../../lib/format';
import MonthSwitcher from '../ui/MonthSwitcher';
import SegmentedControl from '../ui/SegmentedControl';

const TYPE_OPTIONS = [
  { value: '', label: 'Hammasi' },
  { value: 'income', label: 'Daromad', icon: ArrowDownLeft, iconClass: 'text-income-fg' },
  { value: 'expense', label: 'Xarajat', icon: ArrowUpRight, iconClass: 'text-expense-fg' },
];

function Chip({ active, onClick, children, color }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border-[1.5px] px-4 text-sm font-semibold transition-all duration-300 ${
        active ? 'border-transparent bg-fg text-bg shadow-card' : 'border-fg/10 text-muted hover:-translate-y-0.5 hover:border-fg/25 hover:text-fg'
      }`}
    >
      {color && <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />}
      {children}
    </button>
  );
}

/** Oy, tur va kategoriya bo'yicha filtrlar — barchasi bitta kartochkada */
export default function Filters({ filters, onChange, onReset, hasActive }) {
  const allMonths = filters.month === 'all';

  return (
    <section className="card space-y-4 p-4 sm:p-6" aria-label="Filtrlar">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {allMonths ? (
            <button type="button" className="btn-secondary" onClick={() => onChange({ month: currentMonth() })}>
              <CalendarRange className="h-4 w-4" aria-hidden="true" />
              Oy boʻyicha
            </button>
          ) : (
            <MonthSwitcher value={filters.month} onChange={(month) => onChange({ month })} />
          )}
          <Chip active={allMonths} onClick={() => onChange({ month: allMonths ? currentMonth() : 'all' })}>
            <Layers className="h-4 w-4" aria-hidden="true" />
            Barcha oylar
          </Chip>
        </div>
        <SegmentedControl
          label="Yozuv turi"
          options={TYPE_OPTIONS}
          value={filters.type}
          onChange={(type) => onChange({ type })}
          className="w-full lg:w-auto lg:min-w-[22rem]"
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="no-scrollbar -mx-4 flex flex-1 gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Kategoriya">
          <Chip active={!filters.category} onClick={() => onChange({ category: '' })}>
            Barcha kategoriyalar
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} active={filters.category === c.id} color={c.hex} onClick={() => onChange({ category: c.id })}>
              {c.label}
            </Chip>
          ))}
        </div>
        {hasActive && (
          <button type="button" onClick={onReset} className="btn-ghost group hidden shrink-0 sm:inline-flex">
            <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" aria-hidden="true" />
            Tozalash
          </button>
        )}
      </div>
    </section>
  );
}
