import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatMonth } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import AnimatedNumber from '../ui/AnimatedNumber';

const VARIANTS = {
  income: { label: 'Oylik daromad', icon: ArrowDownLeft, chip: 'bg-income/15 text-income-fg' },
  expense: { label: 'Oylik xarajat', icon: ArrowUpRight, chip: 'bg-expense/15 text-expense-fg' },
};

export default function StatCard({ type, value, month }) {
  const { label, icon: Icon, chip } = VARIANTS[type];

  return (
    <motion.section variants={fadeUp} className="card-interactive group p-6" aria-label={label}>
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-sm font-medium text-muted">{label}</h2>
        <span className={`card-media flex h-11 w-11 items-center justify-center rounded-xl ${chip}`}>
          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-4 break-words font-display text-2xl font-bold sm:text-[1.75rem]">
        <AnimatedNumber value={value} />
      </p>
      <p className="mt-1 text-xs text-muted">{formatMonth(month)}</p>
    </motion.section>
  );
}
