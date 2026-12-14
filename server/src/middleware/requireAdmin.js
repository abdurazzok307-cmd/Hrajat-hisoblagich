import { ApiError } from '../utils/ApiError.js';
import { isAdmin } from '../utils/serializeUser.js';

/** protect'dan keyin ishlatiladi: faqat ADMIN_EMAILS ro'yxatidagilar o'tadi */
export function requireAdmin(req, _res, next) {
  // Mavjudligini oshkor qilmaslik uchun 404 qaytaramiz
  if (!isAdmin(req.user)) throw new ApiError(404, 'Manzil topilmadi');
  next();
}
