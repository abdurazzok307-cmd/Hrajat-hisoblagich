import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/token.js';

// Faollik vaqtini har so'rovda emas, ko'pi bilan 5 daqiqada bir marta yozamiz
const SEEN_THROTTLE_MS = 5 * 60 * 1000;

/** Authorization: Bearer <token> sarlavhasini tekshiradi va req.user ni o'rnatadi. */
export async function protect(req, _res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw new ApiError(401, 'Avtorizatsiya talab qilinadi. Iltimos, tizimga kiring');
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, 'Sessiya muddati tugagan. Iltimos, qaytadan kiring');
  }

  const user = await User.findById(payload.sub);
  if (!user) throw new ApiError(401, 'Foydalanuvchi topilmadi');

  if (!user.lastSeenAt || Date.now() - user.lastSeenAt.getTime() > SEEN_THROTTLE_MS) {
    user.lastSeenAt = new Date();
    // Javobni kutib turmaymiz; xato bo'lsa ham so'rov davom etadi
    User.updateOne({ _id: user._id }, { lastSeenAt: user.lastSeenAt }).catch(() => {});
  }

  req.user = user;
  next();
}
