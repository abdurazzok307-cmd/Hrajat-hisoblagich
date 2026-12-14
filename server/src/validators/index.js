import { CATEGORIES, MAX_AMOUNT, NOTE_MAX_LENGTH, TRANSACTION_TYPES } from '../config/constants.js';

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const isBlank = (v) => typeof v !== 'string' || v.trim() === '';

/** Har bir validator { maydon: 'xato matni' } obyektini qaytaradi; bo'sh obyekt — xato yo'q. */
export function validateRegister({ name, email, password } = {}) {
  const errors = {};
  if (isBlank(name) || name.trim().length < 2) errors.name = 'Ism kamida 2 ta belgidan iborat boʻlsin';
  else if (name.trim().length > 50) errors.name = 'Ism 50 ta belgidan oshmasin';
  if (isBlank(email) || !EMAIL_RE.test(email.trim())) errors.email = 'Email manzili notoʻgʻri';
  if (typeof password !== 'string' || password.length < 6)
    errors.password = 'Parol kamida 6 ta belgidan iborat boʻlsin';
  else if (password.length > 128) errors.password = 'Parol juda uzun';
  return errors;
}

export function validateLogin({ email, password } = {}) {
  const errors = {};
  if (isBlank(email)) errors.email = 'Email kiritilishi shart';
  if (typeof password !== 'string' || !password) errors.password = 'Parol kiritilishi shart';
  return errors;
}

export function validateTransaction({ type, amount, category, date, note } = {}) {
  const errors = {};
  if (!TRANSACTION_TYPES.includes(type)) errors.type = 'Turi notoʻgʻri (income yoki expense)';

  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) errors.amount = 'Summa 0 dan katta boʻlishi kerak';
  else if (num > MAX_AMOUNT) errors.amount = 'Summa juda katta';

  if (!CATEGORIES.includes(category)) errors.category = 'Kategoriya notoʻgʻri';

  if (typeof date !== 'string' || !DATE_RE.test(date) || Number.isNaN(Date.parse(date)))
    errors.date = 'Sana YYYY-MM-DD formatida boʻlishi kerak';

  if (note != null && (typeof note !== 'string' || note.length > NOTE_MAX_LENGTH))
    errors.note = `Izoh ${NOTE_MAX_LENGTH} ta belgidan oshmasin`;

  return errors;
}
