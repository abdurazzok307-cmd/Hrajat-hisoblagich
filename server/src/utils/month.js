const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

/** "YYYY-MM" formatidagi qiymatni tekshiradi. */
export const isValidMonth = (value) => typeof value === 'string' && MONTH_RE.test(value);

export const currentMonth = () => new Date().toISOString().slice(0, 7);

/** Oy uchun [start, end) UTC oralig'i. offset — oylar siljishi. */
export function monthRange(month, offset = 0) {
  const [year, m] = month.split('-').map(Number);
  return {
    start: new Date(Date.UTC(year, m - 1 + offset, 1)),
    end: new Date(Date.UTC(year, m + offset, 1)),
  };
}

/** Berilgan oy bilan tugaydigan oxirgi `count` ta oy ro'yxati: ["2026-07", ..., "2026-12"]. */
export function lastMonths(month, count) {
  return Array.from({ length: count }, (_, i) =>
    monthRange(month, i - count + 1).start.toISOString().slice(0, 7),
  );
}
