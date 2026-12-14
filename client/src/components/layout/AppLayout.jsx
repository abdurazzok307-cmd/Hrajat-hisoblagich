import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Plus, ReceiptText } from 'lucide-react';
import { Suspense, useState } from 'react';
import { NavLink, useLocation, useOutlet } from 'react-router-dom';
import { TransactionModalProvider, useTransactionModal } from '../../context/TransactionModalContext';
import { pageTransition } from '../../lib/motion';
import Logo from '../ui/Logo';
import ThemeToggle from '../ui/ThemeToggle';
import PageLoader from './PageLoader';
import UserMenu from './UserMenu';

const NAV_ITEMS = [
  { to: '/', label: 'Bosh sahifa', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Tranzaksiyalar', icon: ReceiptText, tour: 'nav-transactions' },
];

function DesktopNav() {
  return (
    <nav aria-label="Asosiy menyu" className="hidden items-center gap-1 md:flex">
      {NAV_ITEMS.map(({ to, label, icon: Icon, end, tour }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          data-tour={tour}
          className={({ isActive }) =>
            `group relative flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all duration-300 ${
              isActive ? 'text-fg' : 'text-muted hover:text-fg'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl bg-fg/[0.06]"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                />
              )}
              <Icon className="relative h-4 w-4 transition-transform duration-300 group-hover:-rotate-6" aria-hidden="true" />
              <span className="relative">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

function MobileNav({ onAdd }) {
  const [first, second] = NAV_ITEMS;
  const item = ({ to, label, icon: Icon, end, tour }) => (
    <NavLink
      to={to}
      end={end}
      data-tour={tour}
      className={({ isActive }) =>
        `flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors duration-300 ${
          isActive ? 'text-brand-2' : 'text-muted'
        }`
      }
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      {label}
    </NavLink>
  );

  return (
    <nav
      aria-label="Asosiy menyu"
      className="glass fixed inset-x-0 bottom-0 z-40 border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center px-4">
        {item(first)}
        <button
          type="button"
          onClick={onAdd}
          data-tour="add"
          className="btn-primary -mt-8 h-14 w-14 shrink-0 rounded-2xl p-0 shadow-glow"
          aria-label="Yangi yozuv qoʻshish"
        >
          <Plus className="h-6 w-6" aria-hidden="true" />
        </button>
        {item(second)}
      </div>
    </nav>
  );
}

/** Chiqib ketayotgan sahifa eski kontentini saqlab qolishi uchun */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

function LayoutShell() {
  const location = useLocation();
  const { openCreate } = useTransactionModal();

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="sr-only-focusable btn-primary fixed left-4 top-4 z-[60]">
        Asosiy kontentga oʻtish
      </a>

      <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 3xl:max-w-[1600px]">
          <NavLink to="/" className="rounded-xl" aria-label="Xarajat.uz — bosh sahifa">
            <Logo withText />
          </NavLink>
          <DesktopNav />
          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={openCreate} data-tour="add" className="btn-primary group hidden md:inline-flex">
              <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
              Qoʻshish
            </button>
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 pb-32 pt-6 outline-none sm:px-6 sm:pt-8 md:pb-16 lg:px-8 3xl:max-w-[1600px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} {...pageTransition}>
            <Suspense fallback={<PageLoader />}>
              <FrozenOutlet />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <MobileNav onAdd={openCreate} />
    </div>
  );
}

export default function AppLayout() {
  return (
    <TransactionModalProvider>
      <LayoutShell />
    </TransactionModalProvider>
  );
}
