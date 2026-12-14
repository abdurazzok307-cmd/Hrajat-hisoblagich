import mongoose from 'mongoose';
import { CATEGORIES, MAX_AMOUNT, NOTE_MAX_LENGTH, TRANSACTION_TYPES } from '../config/constants.js';

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: { values: TRANSACTION_TYPES, message: 'Turi notoʻgʻri' },
      required: [true, 'Turi koʻrsatilishi shart'],
    },
    amount: {
      type: Number,
      required: [true, 'Summa kiritilishi shart'],
      min: [1, 'Summa 0 dan katta boʻlishi kerak'],
      max: [MAX_AMOUNT, 'Summa juda katta'],
    },
    category: {
      type: String,
      enum: { values: CATEGORIES, message: 'Kategoriya notoʻgʻri' },
      required: [true, 'Kategoriya tanlanishi shart'],
    },
    date: { type: Date, required: [true, 'Sana kiritilishi shart'] },
    note: { type: String, trim: true, maxlength: NOTE_MAX_LENGTH, default: '' },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.user;
        return ret;
      },
    },
  },
);

// Foydalanuvchi yozuvlarini sana bo'yicha tez olish uchun
transactionSchema.index({ user: 1, date: -1 });

export const Transaction = mongoose.model('Transaction', transactionSchema);
