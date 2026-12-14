import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { EASE } from '../../lib/motion';

export const TOUR_STORAGE_KEY = 'xh-tour-done';
const SPOTLIGHT_PADDING = 8;
const GAP = 16;
const TOOLTIP_MAX_WIDTH = 340;

export const DASHBOARD_TOUR = [
  {
    target: 'balance',
    title: 'Umumiy balans',
    text: 'Bu yerda barcha daromad va xarajatlaringiz asosida hisoblangan joriy balansni koʻrasiz.',
  },
  {
    target: 'add',
    title: 'Yozuv qoʻshish',
    text: 'Bu yerda yangi daromad yoki xarajat qoʻshasiz: summa, kategoriya, sana va izoh.',
  },
  {
    target: 'charts',
    title: 'Grafiklar',
    text: 'Bu yerda pulingiz qaysi kategoriyalarga ketayotganini va oylar boʻyicha dinamikani kuzatasiz.',
  },
  {
    target: 'nav-transactions',
    title: 'Barcha yozuvlar',
    text: 'Bu boʻlimda yozuvlarni oy va kategoriya boʻyicha filtrlaysiz, tahrirlaysiz yoki oʻchirasiz.',
  },
];

/** data-tour atributli, ekranda ko'rinib turgan birinchi elementni topadi (mobil/desktop variantlari uchun) */
function findTarget(name) {
  return [...document.querySelectorAll(`[data-tour="${name}"]`)].find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
}

function computeTooltipStyle(rect) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(TOOLTIP_MAX_WIDTH, vw - 32);
  const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, 16), vw - width - 16);
  const spaceBelow = vh - rect.bottom;
  return spaceBelow > 240 || spaceBelow > rect.top
    ? { width, left, top: Math.min(rect.bottom + SPOTLIGHT_PADDING + GAP, vh - 200) }
    : { width, left, bottom: Math.max(vh - rect.top + SPOTLIGHT_PADDING + GAP, 16) };
}

/**
 * Birinchi tashrifda ko'rsatiladigan qadamma-qadam yo'riqnoma.
 * Ko'rilgani localStorage'da saqlanadi va qayta chiqmaydi.
 */
export default function OnboardingTour({ steps = DASHBOARD_TOUR, enabled = true }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(() => (localStorage.getItem(TOUR_STORAGE_KEY) ? -1 : 0));
  const [rect, setRect] = useState(null);
  const primaryRef = useRef(null);
  // Sahifa animatsiyalari tugashini kutamiz
  const [ready, setReady] = useState(false);
  const step = steps[index];
  const active = enabled && ready && Boolean(step);

  useEffect(() => {
    if (!enabled) return undefined;
    const timer = window.setTimeout(() => setReady(true), 800);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  const finish = useCallback(() => {
    localStorage.setItem(TOUR_STORAGE_KEY, '1');
    setIndex(-1);
  }, []);

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= steps.length - 1) {
        localStorage.setItem(TOUR_STORAGE_KEY, '1');
        return -1;
      }
      return i + 1;
    });
  }, [steps.length]);

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  // Maqsad elementni topish, ko'rinadigan qilish va o'lchamini kuzatish
  useLayoutEffect(() => {
    if (!active) return undefined;
    const el = findTarget(step.target);
    if (!el) {
      // Element topilmasa — qadamni o'tkazib yuboramiz
      next();
      return undefined;
    }

    el.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    const update = () => setRect(el.getBoundingClientRect());
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [active, step, next, reduceMotion]);

  // Klaviatura: Esc — yopish, → / ← — qadamlar
  useEffect(() => {
    if (!active) return undefined;
    primaryRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') finish();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, index, finish, next, prev]);

  const isLast = index === steps.length - 1;
  const transition = { duration: 0.3, ease: EASE };

  return createPortal(
    <AnimatePresence>
      {active && rect && (
        <motion.div
          key="tour"
          className="fixed inset-0 z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
        >
          {/* Fon bilan o'zaro ta'sirni bloklaydi */}
          <div className="absolute inset-0" onClick={finish} aria-hidden="true" />

          {/* Spotlight: elementni ajratib ko'rsatadi, qolgan joyni xiralashtiradi */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-2xl ring-2 ring-brand-2"
            style={{ boxShadow: '0 0 0 9999px rgb(3 10 12 / 0.62)' }}
            initial={false}
            animate={{
              top: rect.top - SPOTLIGHT_PADDING,
              left: rect.left - SPOTLIGHT_PADDING,
              width: rect.width + SPOTLIGHT_PADDING * 2,
              height: rect.height + SPOTLIGHT_PADDING * 2,
            }}
            transition={transition}
          />

          <motion.div
            key={index}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
            aria-describedby="tour-text"
            className="absolute rounded-2xl border border-[rgb(var(--glass-border))] bg-surface p-5 shadow-card-hover"
            style={computeTooltipStyle(rect)}
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={transition}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-2/15 px-2.5 py-1 text-xs font-semibold text-fg">
                <Sparkles className="h-3.5 w-3.5 text-brand-2" aria-hidden="true" />
                {index + 1} / {steps.length}
              </span>
              <button type="button" onClick={finish} className="btn-icon -mr-2 -mt-2" aria-label="Yoʻriqnomani yopish">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <h2 id="tour-title" className="mt-3 text-lg font-semibold">
              {step.title}
            </h2>
            <p id="tour-text" className="mt-1.5 text-sm text-muted">
              {step.text}
            </p>

            <div className="mt-5 flex items-center justify-between gap-2">
              <button type="button" onClick={finish} className="btn-ghost -ml-3 px-3">
                Oʻtkazib yuborish
              </button>
              <div className="flex gap-2">
                {index > 0 && (
                  <button type="button" onClick={prev} className="btn-ghost px-3">
                    Orqaga
                  </button>
                )}
                <button ref={primaryRef} type="button" onClick={next} className="btn-primary px-4">
                  {isLast ? 'Tushunarli' : 'Keyingi'}
                </button>
              </div>
            </div>

            <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
              {steps.map((s, i) => (
                <span
                  key={s.target}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-brand-2' : 'w-1.5 bg-fg/20'}`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
