import { AnimatePresence, motion } from 'framer-motion';
import { CircleAlert, CircleCheck, TriangleAlert, X } from 'lucide-react';
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { EASE } from '../lib/motion';

const ToastContext = createContext(null);

const VARIANTS = {
  success: { icon: CircleCheck, accent: 'bg-income', iconClass: 'text-income-fg', title: 'Muvaffaqiyatli' },
  error: { icon: CircleAlert, accent: 'bg-expense', iconClass: 'text-expense-fg', title: 'Xatolik' },
  warning: { icon: TriangleAlert, accent: 'bg-warning', iconClass: 'text-warning-fg', title: 'Diqqat' },
};

const MAX_VISIBLE = 4;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const push = useCallback(
    (type, message, { duration = type === 'error' ? 5000 : 3500 } = {}) => {
      const id = ++idRef.current;
      setToasts((list) => [...list.slice(-(MAX_VISIBLE - 1)), { id, type, message }]);
      window.setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss],
  );

  const toast = useMemo(
    () => ({
      success: (msg, opts) => push('success', msg, opts),
      error: (msg, opts) => push('error', msg, opts),
      warning: (msg, opts) => push('warning', msg, opts),
      dismiss,
    }),
    [push, dismiss],
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col items-stretch gap-2 sm:inset-x-auto sm:right-6 sm:top-6 sm:w-96"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const v = VARIANTS[t.type];
            const Icon = v.icon;
            return (
              <motion.div
                key={t.id}
                layout
                role={t.type === 'error' ? 'alert' : 'status'}
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="glass pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl py-3 pl-5 pr-2 shadow-card-hover"
              >
                <span className={`absolute inset-y-0 left-0 w-1.5 ${v.accent}`} aria-hidden="true" />
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${v.iconClass}`} aria-hidden="true" />
                <div className="min-w-0 flex-1 py-0.5">
                  <p className="text-sm font-semibold">{v.title}</p>
                  <p className="mt-0.5 break-words text-sm text-muted">{t.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  className="btn-icon -my-1 h-11 w-11"
                  aria-label="Xabarni yopish"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast ToastProvider ichida ishlatilishi kerak');
  return ctx;
}
