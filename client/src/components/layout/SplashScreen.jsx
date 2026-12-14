import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';
import Logo from '../ui/Logo';

/** Birinchi kirishdagi yuklanish ekrani (logo animatsiyasi bilan) */
export default function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE } }}
      role="status"
      aria-label="Ilova yuklanmoqda"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative"
      >
        <span className="absolute inset-0 -z-10 animate-pulse rounded-3xl bg-brand-2/40 blur-2xl" />
        <Logo size={72} animated />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.3 }}
        className="mt-6 font-display text-2xl font-bold tracking-tight"
      >
        Xarajat<span className="text-gradient">.uz</span>
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        className="mt-1 text-sm text-muted"
      >
        Pulingiz nazorat ostida
      </motion.p>
      <div className="mt-8 h-1 w-40 overflow-hidden rounded-full bg-fg/10">
        <motion.div
          className="h-full rounded-full bg-brand-gradient"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.1, ease: EASE }}
        />
      </div>
    </motion.div>
  );
}
