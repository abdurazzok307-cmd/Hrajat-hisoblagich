import { motion, useReducedMotion } from 'framer-motion';
import { PieChart as PieIcon } from 'lucide-react';
import { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { getCategory } from '../../constants/categories';
import { formatCompact, formatUZS } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import ChartTooltip from './ChartTooltip';

/**
 * Xarajatlarning kategoriyalar bo'yicha taqsimoti (donut).
 * Rang kategoriyaga bog'langan; identifikatsiya faqat rangga tayanmasligi uchun
 * yonidagi ro'yxatda ikonka, nom, summa va foiz ko'rsatiladi.
 */
export default function CategoryChart({ data, surfaceColor }) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(null);
  const total = data.reduce((sum, d) => sum + d.total, 0);
  const rows = data.map((d) => ({ ...d, ...getCategory(d.category), name: getCategory(d.category).label }));

  return (
    <motion.section variants={fadeUp} className="card p-6 lg:col-span-2" aria-labelledby="cat-chart-title">
      <h2 id="cat-chart-title" className="text-lg font-semibold">
        Kategoriyalar boʻyicha
      </h2>
      <p className="text-sm text-muted">Shu oydagi xarajatlar taqsimoti</p>

      {total === 0 ? (
        <div className="flex flex-col items-center py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fg/[0.06] text-muted">
            <PieIcon className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-4 font-medium">Bu oyda xarajat yoʻq</p>
          <p className="mt-1 text-sm text-muted">Xarajat qoʻshsangiz, taqsimot shu yerda chiqadi</p>
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row lg:flex-col 3xl:flex-row">
          <div className="relative h-48 w-48 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={rows}
                  dataKey="total"
                  nameKey="name"
                  innerRadius="66%"
                  outerRadius="100%"
                  paddingAngle={rows.length > 1 ? 2 : 0}
                  cornerRadius={4}
                  stroke={surfaceColor}
                  strokeWidth={2}
                  startAngle={90}
                  endAngle={-270}
                  isAnimationActive={!reduceMotion}
                  animationDuration={400}
                  onMouseEnter={(_, i) => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {rows.map((r, i) => (
                    <Cell
                      key={r.id}
                      fill={r.hex}
                      opacity={activeIndex === null || activeIndex === i ? 1 : 0.4}
                      style={{ transition: 'opacity 300ms', outline: 'none' }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-muted">Jami</span>
              <span className="font-display text-xl font-bold tabular">{formatCompact(total)}</span>
              <span className="text-xs text-muted">soʻm</span>
            </div>
          </div>

          <ul className="w-full min-w-0 flex-1 space-y-1" aria-label="Kategoriyalar roʻyxati">
            {rows.map((r, i) => {
              const Icon = r.icon;
              const percent = Math.round((r.total / total) * 100);
              return (
                <li
                  key={r.id}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`flex items-center gap-3 rounded-xl p-2 transition-all duration-300 ${
                    activeIndex === i ? 'bg-fg/[0.05]' : ''
                  }`}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${r.hex}26`, color: r.hex }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">{r.label}</span>
                      <span className="shrink-0 text-xs text-muted tabular">{formatUZS(r.total)}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-fg/[0.07]">
                        <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: r.hex }} />
                      </div>
                      <span className="w-9 shrink-0 text-right text-xs font-semibold tabular">{percent}%</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </motion.section>
  );
}
