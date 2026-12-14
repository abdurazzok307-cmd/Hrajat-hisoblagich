import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

/** Raqamni oldingi qiymatdan (birinchi safar 0 dan) yangisiga silliq sanab chiqaradi. */
export function useCountUp(target, duration = 900) {
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(reduceMotion ? target : 0);
  const fromRef = useRef(reduceMotion ? target : 0);

  useEffect(() => {
    if (reduceMotion) {
      fromRef.current = target;
      setValue(target);
      return undefined;
    }

    const from = fromRef.current;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const current = from + (target - from) * easeOutCubic(progress);
      fromRef.current = current;
      setValue(current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, reduceMotion]);

  return value;
}
