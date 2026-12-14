import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { EASE } from '../../lib/motion';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let openCount = 0;

function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    openCount += 1;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      openCount -= 1;
      if (openCount === 0) {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    };
  }, [active]);
}

function ModalPanel({ onClose, title, description, children, size, initialFocusRef }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const descId = useId();
  // Render paytida olinadi — autoFocus fokusni ko'chirishidan oldin
  const [previouslyFocused] = useState(() => document.activeElement);

  useScrollLock(true);

  // Fokusni modal ichida ushlab turish + yopilganda oldingi elementga qaytarish
  useEffect(() => {
    const panel = panelRef.current;
    // Fokus: initialFocusRef → [data-autofocus] maydon → panelning o'zi
    const target = initialFocusRef?.current ?? panel.querySelector('[data-autofocus]') ?? panel;
    target.focus({ preventScroll: true });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const widths = { sm: 'sm:max-w-sm', md: 'sm:max-w-lg', lg: 'sm:max-w-2xl' };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-[#030a0c]/55 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: EASE }}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25, ease: EASE }}
        className={`relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-[rgb(var(--glass-border))] bg-surface p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-card-hover outline-none sm:rounded-2xl sm:p-8 ${widths[size]}`}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id={titleId} className="text-xl font-semibold">
              {title}
            </h2>
            {description && (
              <p id={descId} className="mt-1 text-sm text-muted">
                {description}
              </p>
            )}
          </div>
          <button type="button" onClick={onClose} className="btn-icon group -mr-2 -mt-2" aria-label="Yopish">
            <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
          </button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

/** Scale + fade bilan ochiladigan, klaviatura bilan boshqariladigan modal oyna */
export default function Modal({ open, size = 'md', ...props }) {
  return createPortal(
    <AnimatePresence>{open && <ModalPanel key="modal" size={size} {...props} />}</AnimatePresence>,
    document.body,
  );
}
