import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { formatMonth, formatSigned } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import AnimatedNumber from '../ui/AnimatedNumber';

/** Katta gradient fonli balans kartochkasi (yaltiroq shine effekt bilan) */
export default function BalanceCard({ balance, monthIncome, monthExpense, month }) {
  const net = monthIncome - monthExpense;
  const TrendIcon = net >= 0 ? TrendingUp : TrendingDown;

  return (
    <motion.section
      variants={fadeUp}
      data-tour="balance"
      aria-labelledby="balance-title"
      className="shine group relative overflow-hidden rounded-2xl bg-brand-gradient p-6 text-ink shadow-glow transition-all duration-300 hover:-translate-y-1 sm:p-8 md:col-span-2"
    >
      {/* Dekorativ doiralar */}
      <span aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/20 blur-2xl transition-transform duration-300 group-hover:scale-105" />
      <span aria-hidden="true" className="absolute -bottom-20 right-24 h-48 w-48 rounded-full border-[24px] border-white/10" />

      <div className="relative z-[2] flex h-full flex-col justify-between gap-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="balance-title" className="font-sans text-sm font-semibold text-ink/80">
              Umumiy balans
            </h2>
            <p className="mt-2 break-words font-display text-[clamp(1.5rem,7vw,2.75rem)] font-bold leading-tight">
              <AnimatedNumber value={balance} />
            </p>
          </div>
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/25 xs:flex backdrop-blur transition-transform duration-300 group-hover:rotate-6">
            <Wallet className="h-6 w-6" aria-hidden="true" />
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/30 px-3 py-1.5 font-semibold backdrop-blur">
            <TrendIcon className="h-4 w-4" aria-hidden="true" />
            <span className="tabular">{net === 0 ? '0 soʻm' : formatSigned(net, net > 0 ? 'income' : 'expense')}</span>
          </span>
          <span className="text-ink/80">{formatMonth(month)} natijasi</span>
        </div>
      </div>
    </motion.section>
  );
}
