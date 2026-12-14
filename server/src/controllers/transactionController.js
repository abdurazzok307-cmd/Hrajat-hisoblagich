import { Transaction } from '../models/Transaction.js';
import { CATEGORIES, TRANSACTION_TYPES } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';
import { currentMonth, isValidMonth, lastMonths, monthRange } from '../utils/month.js';

const MAX_LIMIT = 2000;
const CHART_MONTHS = 6;

/** Faqat ruxsat etilgan maydonlarni oladi (mass-assignment'dan himoya). */
const pickPayload = ({ type, amount, category, date, note }) => ({
  type,
  amount: Math.round(Number(amount)),
  category,
  date: new Date(`${date}T00:00:00.000Z`),
  note: (note ?? '').trim(),
});

const sumByType = (rows) => {
  const map = Object.fromEntries(rows.map((r) => [r._id, r.total]));
  return { income: map.income ?? 0, expense: map.expense ?? 0 };
};

/** GET /api/transactions?month=YYYY-MM&category=food&type=expense&limit=5 */
export async function listTransactions(req, res) {
  const { month, category, type } = req.query;
  const filter = { user: req.user._id };

  if (isValidMonth(month)) {
    const { start, end } = monthRange(month);
    filter.date = { $gte: start, $lt: end };
  }
  if (CATEGORIES.includes(category)) filter.category = category;
  if (TRANSACTION_TYPES.includes(type)) filter.type = type;

  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || MAX_LIMIT, 1), MAX_LIMIT);

  const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 }).limit(limit);
  res.json({ transactions });
}

/** POST /api/transactions */
export async function createTransaction(req, res) {
  const transaction = await Transaction.create({ ...pickPayload(req.body), user: req.user._id });
  res.status(201).json({ transaction });
}

/** PUT /api/transactions/:id */
export async function updateTransaction(req, res) {
  const transaction = await Transaction.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    pickPayload(req.body),
    { new: true, runValidators: true },
  );
  if (!transaction) throw new ApiError(404, 'Yozuv topilmadi');
  res.json({ transaction });
}

/** DELETE /api/transactions/:id */
export async function deleteTransaction(req, res) {
  const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!transaction) throw new ApiError(404, 'Yozuv topilmadi');
  res.json({ id: transaction.id });
}

/**
 * GET /api/transactions/stats?month=YYYY-MM
 * Dashboard uchun: umumiy balans, oylik jami, kategoriyalar va oxirgi 6 oy dinamikasi.
 */
export async function getStats(req, res) {
  const month = isValidMonth(req.query.month) ? req.query.month : currentMonth();
  const userId = req.user._id;
  const { start, end } = monthRange(month);
  const { start: chartStart } = monthRange(month, -(CHART_MONTHS - 1));
  const groupByType = { $group: { _id: '$type', total: { $sum: '$amount' } } };

  const [allTime, thisMonth, byCategory, monthlyRows] = await Promise.all([
    Transaction.aggregate([{ $match: { user: userId } }, groupByType]),
    Transaction.aggregate([{ $match: { user: userId, date: { $gte: start, $lt: end } } }, groupByType]),
    Transaction.aggregate([
      { $match: { user: userId, type: 'expense', date: { $gte: start, $lt: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]),
    Transaction.aggregate([
      { $match: { user: userId, date: { $gte: chartStart, $lt: end } } },
      {
        $group: {
          _id: { month: { $dateToString: { format: '%Y-%m', date: '$date' } }, type: '$type' },
          total: { $sum: '$amount' },
        },
      },
    ]),
  ]);

  const totals = sumByType(allTime);
  const monthTotals = sumByType(thisMonth);

  const monthly = lastMonths(month, CHART_MONTHS).map((m) => {
    const find = (type) => monthlyRows.find((r) => r._id.month === m && r._id.type === type)?.total ?? 0;
    return { month: m, income: find('income'), expense: find('expense') };
  });

  // Kategoriyalar doimiy tartibda — grafik ranglari kategoriyaga bog'langan bo'lib qoladi
  const categories = CATEGORIES.map((category) => {
    const row = byCategory.find((r) => r._id === category);
    return { category, total: row?.total ?? 0, count: row?.count ?? 0 };
  }).filter((c) => c.total > 0);

  res.json({
    month,
    balance: totals.income - totals.expense,
    totalIncome: totals.income,
    totalExpense: totals.expense,
    monthIncome: monthTotals.income,
    monthExpense: monthTotals.expense,
    byCategory: categories,
    monthly,
  });
}
