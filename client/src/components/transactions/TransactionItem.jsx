import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import { forwardRef } from 'react';
import { getCategory, TYPE_LABELS } from '../../constants/categories';
import { formatDate, formatSigned } from '../../lib/format';
import { EASE } from '../../lib/motion';
import RowActionsMenu from './RowActionsMenu';

/** Bitta yozuv qatori. Qo'shilganda/o'chirilganda silliq animatsiya. */
const TransactionItem = forwardRef(function TransactionItem({ transaction: tx, onEdit, onDelete, showDate = false }, ref) {
  const cat = getCategory(tx.category);
  const Icon = cat.icon;
  const title = tx.note || cat.label;
  const amount = formatSigned(tx.amount, tx.type);
  const amountClass = tx.type === 'income' ? 'text-income-fg' : 'text-expense-fg';

  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -24, transition: { duration: 0.2, ease: EASE } }}
      transition={{ duration: 0.3, ease: EASE }}
      className="group relative flex items-center gap-3 rounded-xl p-2 transition-colors focus-within:z-10 duration-300 hover:bg-fg/[0.04] sm:gap-4 sm:p-3"
    >
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6"
        style={{ backgroundColor: `${cat.hex}26`, color: cat.hex }}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{title}</p>
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-xs text-muted">
            {cat.label}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, </span>
            {showDate ? formatDate(tx.date) : TYPE_LABELS[tx.type]}
          </p>
          {/* Telefonda summa ikkinchi qatorda — sarlavha uchun joy qoladi */}
          <p className={`shrink-0 text-sm font-semibold tabular sm:hidden ${amountClass}`}>{amount}</p>
        </div>
      </div>

      <p className={`hidden shrink-0 text-right text-base font-semibold tabular sm:block ${amountClass}`}>
        <span className="sr-only">{TYPE_LABELS[tx.type]}: </span>
        {amount}
      </p>

      {(onEdit || onDelete) && (
        <>
          <div className="sm:hidden">
            <RowActionsMenu
              label={title}
              onEdit={onEdit && (() => onEdit(tx))}
              onDelete={onDelete && (() => onDelete(tx))}
            />
          </div>
          <div className="hidden shrink-0 sm:flex sm:opacity-60 sm:transition-opacity sm:duration-300 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
            {onEdit && (
              <button type="button" onClick={() => onEdit(tx)} className="btn-icon hover:text-brand-2" aria-label={`Tahrirlash: ${title}`}>
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(tx)}
                className="btn-icon hover:bg-expense/10 hover:text-expense-fg"
                aria-label={`Oʻchirish: ${title}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}
    </motion.li>
  );
});

export default TransactionItem;
