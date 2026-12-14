import { Router } from 'express';
import {
  createTransaction,
  deleteTransaction,
  getStats,
  listTransactions,
  updateTransaction,
} from '../controllers/transactionController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { validateTransaction } from '../validators/index.js';

const router = Router();

router.use(protect);

router.get('/stats', getStats);
router.route('/').get(listTransactions).post(validate(validateTransaction), createTransaction);
router.route('/:id').put(validate(validateTransaction), updateTransaction).delete(deleteTransaction);

export default router;
