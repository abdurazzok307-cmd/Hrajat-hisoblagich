import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/token.js';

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

  req.user = user;
  next();
}
