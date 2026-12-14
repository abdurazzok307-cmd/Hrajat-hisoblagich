import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeUp, stagger } from '../lib/motion';

export default function NotFound() {
  return (
    <motion.main
      variants={stagger()}
      initial="hidden"
      animate="show"
      className="flex min-h-[100dvh] flex-col items-center justify-center px-4 text-center"
    >
      <motion.p variants={fadeUp} className="text-gradient font-display text-8xl font-bold sm:text-9xl">
        404
      </motion.p>
      <motion.h1 variants={fadeUp} className="mt-4 text-2xl font-bold">
        Sahifa topilmadi
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-2 max-w-sm text-muted">
        Siz qidirayotgan sahifa mavjud emas yoki koʻchirilgan.
      </motion.p>
      <motion.div variants={fadeUp} className="mt-8">
        <Link to="/" className="btn-primary group">
          <Home className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
          Bosh sahifaga qaytish
        </Link>
      </motion.div>
    </motion.main>
  );
}
