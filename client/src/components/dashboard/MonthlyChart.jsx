import { motion, useReducedMotion } from 'framer-motion';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatCompact, formatMonth, formatMonthShort } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import ChartTooltip from './ChartTooltip';

const SERIES = [
  { key: 'income', name: 'Daromad', color: '#22C55E' },
  { key: 'expense', name: 'Xarajat', color: '#F43F5E' },
];

/** Oxirgi 6 oy: daromad va xarajat ustunlari */
export default function MonthlyChart({ data, mutedColor, gridColor }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section variants={fadeUp} className="card flex flex-col p-6 lg:col-span-3" aria-labelledby="monthly-chart-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="monthly-chart-title" className="text-lg font-semibold">
            Oylar boʻyicha
          </h2>
          <p className="text-sm text-muted">Oxirgi 6 oy dinamikasi</p>
        </div>
        <ul className="flex gap-4 text-sm" aria-label="Grafik belgilari">
          {SERIES.map((s) => (
            <li key={s.key} className="flex items-center gap-2 text-muted">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden="true" />
              {s.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 h-64 sm:h-72 lg:h-auto lg:min-h-[18rem] lg:flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={2} barCategoryGap="28%" margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="4 4" />
            <XAxis
              dataKey="month"
              tickFormatter={formatMonthShort}
              tick={{ fill: mutedColor, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={formatCompact}
              tick={{ fill: mutedColor, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={64}
            />
            <Tooltip content={<ChartTooltip labelFormatter={formatMonth} />} cursor={{ fill: gridColor, radius: 8 }} />
            {SERIES.map((s) => (
              <Bar
                key={s.key}
                dataKey={s.key}
                name={s.name}
                fill={s.color}
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
                isAnimationActive={!reduceMotion}
                animationDuration={400}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Ekran o'quvchilar uchun jadval ko'rinishi */}
      <div className="sr-only">
      <table>
        <caption>Oxirgi 6 oy boʻyicha daromad va xarajat</caption>
        <thead>
          <tr>
            <th scope="col">Oy</th>
            <th scope="col">Daromad</th>
            <th scope="col">Xarajat</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.month}>
              <th scope="row">{formatMonth(row.month)}</th>
              <td>{row.income} soʻm</td>
              <td>{row.expense} soʻm</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </motion.section>
  );
}
