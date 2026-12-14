/**
 * Demo foydalanuvchi va oxirgi 6 oy uchun namunaviy ma'lumotlar yaratadi.
 * Ishga tushirish: npm run seed
 * Kirish: demo@example.com / demo1234
 */
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { Transaction } from '../models/Transaction.js';
import { User } from '../models/User.js';

const DEMO = { name: 'Demo Foydalanuvchi', email: 'demo@example.com', password: 'demo1234' };

const EXPENSES = [
  { category: 'food', min: 30_000, max: 350_000, perMonth: 9, notes: ['Korzinka', 'Bozor', 'Tushlik', 'Non va sut'] },
  { category: 'transport', min: 5_000, max: 80_000, perMonth: 6, notes: ['Taksi', 'Metro kartasi', 'Benzin'] },
  { category: 'utilities', min: 80_000, max: 450_000, perMonth: 3, notes: ['Elektr energiya', 'Gaz', 'Internet'] },
  { category: 'entertainment', min: 40_000, max: 300_000, perMonth: 3, notes: ['Kino', 'Kafe', 'Obuna'] },
  { category: 'other', min: 20_000, max: 500_000, perMonth: 2, notes: ['Sovgʻa', 'Dorixona', 'Kiyim'] },
];

const rand = (min, max) => Math.round((Math.random() * (max - min) + min) / 1000) * 1000;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function dateIn(monthOffset) {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth() + monthOffset;
  const lastDay = monthOffset === 0 ? now.getUTCDate() : new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, 1 + Math.floor(Math.random() * lastDay)));
}

async function seed() {
  await connectDB(env.mongoUri);

  const existing = await User.findOne({ email: DEMO.email });
  if (existing) {
    await Transaction.deleteMany({ user: existing._id });
    await existing.deleteOne();
  }
  const user = await User.create(DEMO);

  const docs = [];
  for (let offset = -5; offset <= 0; offset += 1) {
    docs.push({ type: 'income', category: 'other', amount: rand(7_000_000, 9_000_000), note: 'Oylik maosh', date: dateIn(offset) });
    if (Math.random() > 0.5) docs.push({ type: 'income', category: 'other', amount: rand(500_000, 2_000_000), note: 'Frilans loyiha', date: dateIn(offset) });

    for (const e of EXPENSES) {
      for (let i = 0; i < e.perMonth; i += 1) {
        docs.push({ type: 'expense', category: e.category, amount: rand(e.min, e.max), note: pick(e.notes), date: dateIn(offset) });
      }
    }
  }

  await Transaction.insertMany(docs.map((d) => ({ ...d, user: user._id })));
  console.log(`🌱 ${docs.length} ta yozuv yaratildi. Kirish: ${DEMO.email} / ${DEMO.password}`);
  await mongoose.connection.close();
}

seed().catch(async (err) => {
  console.error('❌ Seed xatosi:', err);
  await mongoose.connection.close();
  process.exit(1);
});
