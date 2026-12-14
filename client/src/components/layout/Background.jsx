import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

/** Kursorga ergashuvchi yumshoq yorug'lik — faqat sichqonchali qurilmalarda */
function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
        el.style.opacity = '1';
        frame = 0;
      });
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
      style={{ background: 'radial-gradient(circle, rgb(var(--brand-2) / 0.12), transparent 60%)' }}
    />
  );
}

/** Fonda sekin harakatlanuvchi, xiralashtirilgan gradient "blob"lar */
export default function Background() {
  const reduceMotion = useReducedMotion();
  const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] animate-blob rounded-full bg-brand-1 blur-[100px]"
        style={{ opacity: 'var(--blob-opacity)' }}
      />
      <div
        className="absolute -right-[15%] top-[20%] h-[45vmax] w-[45vmax] animate-blob rounded-full bg-brand-3 blur-[110px]"
        style={{ opacity: 'var(--blob-opacity)', animationDelay: '-8s' }}
      />
      <div
        className="absolute -bottom-[20%] left-[25%] h-[40vmax] w-[40vmax] animate-blob rounded-full bg-brand-2 blur-[100px]"
        style={{ opacity: 'calc(var(--blob-opacity) * 0.8)', animationDelay: '-16s' }}
      />
      {/* Nozik nuqtali to'r — chuqurlik hissi uchun */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--color-fg) / 0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, black, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 70%)',
        }}
      />
      {finePointer && !reduceMotion && <CursorGlow />}
    </div>
  );
}
