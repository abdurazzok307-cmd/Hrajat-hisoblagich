import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { serializeUser } from '../utils/serializeUser.js';
import { signToken } from '../utils/token.js';

const authResponse = (user) => ({ token: signToken(user._id), user: serializeUser(user) });

/** POST /api/auth/register */
export async function register(req, res) {
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();

  if (await User.exists({ email })) {
    throw new ApiError(409, 'Bu email bilan allaqachon roʻyxatdan oʻtilgan');
  }

  const user = await User.create({ name, email, password: req.body.password });
  res.status(201).json(authResponse(user));
}

/** POST /api/auth/login */
export async function login(req, res) {
  const email = req.body.email.trim().toLowerCase();
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new ApiError(401, 'Email yoki parol notoʻgʻri');
  }

  user.lastSeenAt = new Date();
  await user.save();
  res.json(authResponse(user));
}

/** GET /api/auth/me */
export function me(req, res) {
  res.json({ user: serializeUser(req.user) });
}
