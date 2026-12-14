import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { login, me, register } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { validateLogin, validateRegister } from '../validators/index.js';

const router = Router();

// Parolni taxmin qilishga (brute-force) qarshi himoya
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Juda koʻp urinish. 15 daqiqadan soʻng qayta urinib koʻring' },
});

router.post('/register', authLimiter, validate(validateRegister), register);
router.post('/login', authLimiter, validate(validateLogin), login);
router.get('/me', protect, me);

export default router;
