const NBSP = ' ';

export const MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr',
];
export const MONTHS_SHORT = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

/** 1250000 → "1 250 000" (bo'shliqlar ajralmas, qatorga bo'linmaydi) */
export function formatNumber(value) {
  const n = Math.round(Number(value) || 0);
  const grouped = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return n < 0 ? `−${grouped}` : grouped;
}

/** 1250000 → "1 250 000 soʻm" */
export const formatUZS = (value) => `${formatNumber(value)}${NBSP}soʻm`;

/** Belgili summa: +1 250 000 soʻm / −50 000 soʻm */
export const formatSigned = (value, type) => `${type === 'income' ? '+' : '−'}${formatUZS(Math.abs(value))}`;

/** Grafik o'qlari uchun qisqa format: 1,2 mln / 350 ming */
export function formatCompact(value) {
  const n = Math.abs(value);
  const fmt = (x) => x.toFixed(x < 10 && x % 1 !== 0 ? 1 : 0).replace('.', ',');
  if (n >= 1e9) return `${fmt(value / 1e9)} mlrd`;
  if (n >= 1e6) return `${fmt(value / 1e6)} mln`;
  if (n >= 1e3) return `${fmt(value / 1e3)} ming`;
  return String(value);
}

const pad = (n) => String(n).padStart(2, '0');

/** Mahalliy sana → "YYYY-MM-DD" */
export const toISODate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Joriy oy → "YYYY-MM" */
export const currentMonth = () => toISODate().slice(0, 7);

/** "2026-12" → "Dekabr 2026" */
export function formatMonth(month) {
  const [y, m] = month.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "2026-12" → "Dek" */
export const formatMonthShort = (month) => MONTHS_SHORT[Number(month.slice(5, 7)) - 1];

/** Oyni siljitish: ("2026-12", 1) → "2027-01" */
export function shiftMonth(month, delta) {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

/** ISO sana → "14-dekabr" (joriy yil bo'lmasa yil ham qo'shiladi) */
export function formatDate(iso) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const base = `${d}-${MONTHS[m - 1].toLowerCase()}`;
  return y === new Date().getFullYear() ? base : `${base}, ${y}`;
}

/** Sana sarlavhasi: "Bugun", "Kecha" yoki "14-dekabr" */
export function formatDayHeading(iso) {
  const day = iso.slice(0, 10);
  const today = toISODate();
  const yesterday = toISODate(new Date(Date.now() - 86_400_000));
  if (day === today) return 'Bugun';
  if (day === yesterday) return 'Kecha';
  return formatDate(day);
}

/** ISO vaqt → "hozirgina", "5 daqiqa oldin", "3 soat oldin", "2 kun oldin" yoki sana */
export function formatRelative(iso) {
  if (!iso) return '—';
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return 'hozirgina';
  if (minutes < 60) return `${minutes} daqiqa oldin`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} soat oldin`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} kun oldin`;
  return formatDate(toISODate(new Date(iso)));
}
