import { motion } from 'framer-motion';
import { CloudOff, RefreshCw } from 'lucide-react';
import { fadeUp } from '../../lib/motion';

/** Xato holati: tushunarli matn + "Qayta urinish" tugmasi */
export default function ErrorState({ message, onRetry, title = 'Maʼlumotlarni yuklab boʻlmadi' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="show"
      role="alert"
      className="card flex flex-col items-center px-6 py-12 text-center"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-expense/10 text-expense-fg">
        <CloudOff className="h-7 w-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-primary group mt-6">
          <RefreshCw className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />
          Qayta urinish
        </button>
      )}
    </motion.div>
  );
}
