import { Bus, Gamepad2, Shapes, ShoppingBasket, Zap } from 'lucide-react';

/**
 * Kategoriyalar doimiy tartibda — rang kategoriyaga bog'langan (reytingga emas).
 * `colorVar` — index.css dagi CSS o'zgaruvchisi.
 */
export const CATEGORIES = [
  { id: 'food', label: 'Oziq-ovqat', icon: ShoppingBasket, colorVar: '--cat-food', hex: '#8B5CF6' },
  { id: 'transport', label: 'Transport', icon: Bus, colorVar: '--cat-transport', hex: '#3B82F6' },
  { id: 'utilities', label: 'Kommunal', icon: Zap, colorVar: '--cat-utilities', hex: '#F59E0B' },
  { id: 'entertainment', label: 'Oʻyin-kulgi', icon: Gamepad2, colorVar: '--cat-entertainment', hex: '#EC4899' },
  { id: 'other', label: 'Boshqa', icon: Shapes, colorVar: '--cat-other', hex: '#64748B' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const getCategory = (id) => CATEGORY_MAP[id] ?? CATEGORY_MAP.other;

export const TYPE_LABELS = { income: 'Daromad', expense: 'Xarajat' };
