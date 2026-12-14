import { formatUZS } from '../../lib/format';

/** Recharts uchun glass uslubidagi tooltip. Matn — matn rangida, rang faqat belgi (nuqta)da. */
export default function ChartTooltip({ active, payload, label, labelFormatter }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="glass rounded-xl px-3.5 py-2.5 text-sm shadow-card-hover">
      {label != null && <p className="mb-1.5 font-semibold">{labelFormatter ? labelFormatter(label) : label}</p>}
      <ul className="space-y-1">
        {payload.map((item) => (
          <li key={item.dataKey ?? item.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.payload?.hex ?? item.payload?.fill ?? item.color }} aria-hidden="true" />
            <span className="text-muted">{item.name}:</span>
            <span className="font-semibold tabular">{formatUZS(item.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
