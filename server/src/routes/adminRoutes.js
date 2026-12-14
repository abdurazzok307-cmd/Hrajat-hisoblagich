import { Router } from 'express';
import { getOverview, listUsers } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

router.use(protect, requireAdmin);

router.get('/overview', getOverview);
router.get('/users', listUsers);

export default router;
