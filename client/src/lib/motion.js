/** Barcha animatsiyalar uchun yagona easing: cubic-bezier(0.4, 0, 0.2, 1) */
export const EASE = [0.4, 0, 0.2, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export const stagger = (delay = 0.07) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
});

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: EASE } },
};

export const popIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: EASE } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2, ease: EASE } },
};

/** Scroll paytida paydo bo'ladigan bloklar uchun umumiy props */
export const revealProps = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.15 },
};
