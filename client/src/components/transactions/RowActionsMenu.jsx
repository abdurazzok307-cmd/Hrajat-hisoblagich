import { AnimatePresence, motion } from 'framer-motion';
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { popIn } from '../../lib/motion';

/** Kichik ekranlar uchun: tahrirlash/o'chirish bitta "⋮" menyusida */
export default function RowActionsMenu({ label, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const run = (fn) => () => {
    setOpen(false);
    fn();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="btn-icon"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Amallar: ${label}`}
      >
        <EllipsisVertical className="h-4 w-4" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            {...popIn}
            role="menu"
            className="absolute right-0 top-full z-20 mt-1 w-44 origin-top-right rounded-xl border border-[rgb(var(--glass-border))] bg-surface p-1.5 shadow-card-hover"
          >
            {onEdit && (
              <button type="button" role="menuitem" onClick={run(onEdit)} className="flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors duration-300 hover:bg-fg/[0.06]">
                <Pencil className="h-4 w-4 text-muted" aria-hidden="true" />
                Tahrirlash
              </button>
            )}
            {onDelete && (
              <button type="button" role="menuitem" onClick={run(onDelete)} className="flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-expense-fg transition-colors duration-300 hover:bg-expense/10">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Oʻchirish
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
