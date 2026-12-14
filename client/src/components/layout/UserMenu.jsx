import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, LogOut, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { popIn } from '../../lib/motion';

const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

export default function UserMenu() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleLogout = () => {
    setOpen(false);
    logout();
    toast.success('Tizimdan chiqdingiz. Yana kutib qolamiz!');
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex min-h-[44px] items-center gap-2 rounded-xl px-1.5 transition-all duration-300 hover:bg-fg/[0.06] sm:pr-3"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-sm font-bold text-ink">
          {initials(user?.name)}
        </span>
        <span className="hidden max-w-[10rem] truncate text-sm font-medium lg:block">{user?.name}</span>
        <ChevronDown
          className={`hidden h-4 w-4 text-muted transition-transform duration-300 sm:block ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
        <span className="sr-only">Foydalanuvchi menyusi</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...popIn}
            role="menu"
            className="glass absolute right-0 top-full mt-2 w-64 origin-top-right rounded-2xl p-2 shadow-card-hover"
          >
            <div className="border-b border-fg/10 px-3 pb-3 pt-2">
              <p className="truncate text-sm font-semibold">{user?.name}</p>
              <p className="truncate text-xs text-muted">{user?.email}</p>
            </div>
            {user?.isAdmin && (
              <Link
                to="/admin"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="group mt-2 flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium transition-all duration-300 hover:bg-fg/[0.06]"
              >
                <ShieldCheck className="h-4 w-4 text-brand-2 transition-transform duration-300 group-hover:-rotate-6" aria-hidden="true" />
                Admin panel
              </Link>
            )}
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="group mt-2 flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-expense-fg transition-all duration-300 hover:bg-expense/10"
            >
              <LogOut className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              Chiqish
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
