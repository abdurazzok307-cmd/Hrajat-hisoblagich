import { motion } from 'framer-motion';
import { ChartPie, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeUp, stagger } from '../../lib/motion';
import Logo from '../ui/Logo';
import ThemeToggle from '../ui/ThemeToggle';

const FEATURES = [
  { icon: ChartPie, title: 'Aniq tahlil', text: 'Kategoriya va oylar boʻyicha grafiklar' },
  { icon: ShieldCheck, title: 'Xavfsiz', text: 'Maʼlumotlaringiz shifrlangan holda saqlanadi' },
  { icon: Smartphone, title: 'Har joyda', text: 'Telefon, planshet va kompyuterda qulay' },
];

/** Login va Register sahifalari uchun umumiy ikki ustunli maket */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-[100dvh] lg:grid-cols-2">
      {/* Chap tomon: brend paneli (faqat katta ekranlarda) */}
      <aside className="relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between xl:p-16">
        <Link to="/login" className="w-fit rounded-xl">
          <Logo withText />
        </Link>

        <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="max-w-lg">
          <motion.h2 variants={fadeUp} className="text-4xl font-bold leading-tight xl:text-5xl">
            Har bir soʻmingizni <span className="text-gradient">nazorat qiling</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-muted">
            Daromad va xarajatlaringizni yozib boring, pulingiz qayerga ketayotganini aniq biling.
          </motion.p>
          <ul className="mt-10 space-y-3">
            {FEATURES.map(({ icon: Icon, title: t, text }) => (
              <motion.li key={t} variants={fadeUp} className="card-interactive group flex items-center gap-4 p-4">
                <span className="card-media flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-ink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <p className="text-sm text-muted">© {new Date().getFullYear()} Xarajat.uz</p>
      </aside>

      {/* O'ng tomon: forma */}
      <main className="flex flex-col px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/login" className="rounded-xl lg:hidden" aria-label="Xarajat.uz">
            <Logo withText />
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <motion.div
            variants={stagger(0.06)}
            initial="hidden"
            animate="show"
            className="card w-full max-w-md p-6 sm:p-10"
          >
            <motion.h1 variants={fadeUp} className="text-2xl font-bold sm:text-3xl">
              {title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-2 text-sm text-muted">
              {subtitle}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8">
              {children}
            </motion.div>
            <motion.p variants={fadeUp} className="mt-8 text-center text-sm text-muted">
              {footer}
            </motion.p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
