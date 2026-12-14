import { Transaction } from '../models/Transaction.js';
import { User } from '../models/User.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const PAGE_SIZE = 20;
const SIGNUP_DAYS = 14;

const ago = (ms) => new Date(Date.now() - ms);
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * GET /api/admin/overview
 * Umumiy ko'rsatkichlar. Foydalanuvchilarning summalari ataylab qaytarilmaydi —
 * admin faqat faollikni ko'radi, shaxsiy moliyaviy ma'lumotni emas.
 */
export async function getOverview(_req, res) {
  const [totalUsers, newUsers24h, newUsers7d, activeUsers24h, activeUsers7d, totalTransactions, transactions24h, signups] =
    await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: ago(DAY_MS) } }),
      User.countDocuments({ createdAt: { $gte: ago(7 * DAY_MS) } }),
      User.countDocuments({ lastSeenAt: { $gte: ago(DAY_MS) } }),
      User.countDocuments({ lastSeenAt: { $gte: ago(7 * DAY_MS) } }),
      Transaction.estimatedDocumentCount(),
      Transaction.countDocuments({ createdAt: { $gte: ago(DAY_MS) } }),
      User.aggregate([
        { $match: { createdAt: { $gte: ago(SIGNUP_DAYS * DAY_MS) } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'Asia/Tashkent' } },
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

  // Bo'sh kunlarni ham 0 bilan to'ldiramiz (Toshkent vaqti bo'yicha)
  const byDay = new Map(signups.map((s) => [s._id, s.count]));
  const dayKey = (date) => date.toLocaleDateString('en-CA', { timeZone: 'Asia/Tashkent' });
  const signupsByDay = Array.from({ length: SIGNUP_DAYS }, (_, i) => {
    const day = dayKey(ago((SIGNUP_DAYS - 1 - i) * DAY_MS));
    return { day, count: byDay.get(day) ?? 0 };
  });

  res.json({
    users: { total: totalUsers, new24h: newUsers24h, new7d: newUsers7d, active24h: activeUsers24h, active7d: activeUsers7d },
    transactions: { total: totalTransactions, last24h: transactions24h },
    signupsByDay,
  });
}

/** GET /api/admin/users?search=&page=1 */
export async function listUsers(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const search = String(req.query.search ?? '').trim().slice(0, 100);

  const filter = search
    ? { $or: [{ name: new RegExp(escapeRegex(search), 'i') }, { email: new RegExp(escapeRegex(search), 'i') }] }
    : {};

  const [total, users] = await Promise.all([
    User.countDocuments(filter),
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
  ]);

  // Har bir foydalanuvchining yozuvlari soni va oxirgi yozuv vaqti
  const activity = await Transaction.aggregate([
    { $match: { user: { $in: users.map((u) => u._id) } } },
    { $group: { _id: '$user', count: { $sum: 1 }, lastAt: { $max: '$createdAt' } } },
  ]);
  const byUser = new Map(activity.map((a) => [String(a._id), a]));

  res.json({
    users: users.map((u) => ({
      id: u._id,
      name: u.name,
      email: u.email,
      createdAt: u.createdAt,
      lastSeenAt: u.lastSeenAt ?? null,
      transactionCount: byUser.get(String(u._id))?.count ?? 0,
      lastTransactionAt: byUser.get(String(u._id))?.lastAt ?? null,
    })),
    page,
    pageSize: PAGE_SIZE,
    total,
    hasMore: page * PAGE_SIZE < total,
  });
}
