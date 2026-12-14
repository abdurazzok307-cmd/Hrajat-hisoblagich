import { AnimatePresence, motion } from 'framer-motion';
import { Plus, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { transactionsApi } from '../api/transactions';
import Filters from '../components/transactions/Filters';
import ListSkeleton from '../components/transactions/ListSkeleton';
import TransactionItem from '../components/transactions/TransactionItem';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { getCategory } from '../constants/categories';
import { useToast } from '../context/ToastContext';
import { useTransactionModal } from '../context/TransactionModalContext';
import { useAsync } from '../hooks/useAsync';
import { currentMonth, formatDayHeading, formatSigned, formatUZS } from '../lib/format';
import { EASE, fadeUp, stagger } from '../lib/motion';

function useFilters() {
  const [params, setParams] = useSearchParams();
  const filters = {
    month: params.get('month') || currentMonth(),
    type: params.get('type') || '',
    category: params.get('category') || '',
  };

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setParams(next, { replace: true });
  };

  const reset = () => setParams({}, { replace: true });
  const hasActive = Boolean(filters.type || filters.category || filters.month !== currentMonth());

  return { filters, update, reset, hasActive };
}

function Summary({ items }) {
  const totals = items.reduce(
    (acc, t) => ({ ...acc, [t.type]: acc[t.type] + t.amount }),
    { income: 0, expense: 0 },
  );
  const net = totals.income - totals.expense;
  const cells = [
    { label: 'Daromad', value: formatUZS(totals.income), className: 'text-income-fg' },
    { label: 'Xarajat', value: formatUZS(totals.expense), className: 'text-expense-fg' },
    { label: 'Farq', value: net === 0 ? formatUZS(0) : formatSigned(net, net > 0 ? 'income' : 'expense'), className: 'text-fg' },
  ];

  return (
    <motion.dl variants={stagger(0.05)} initial="hidden" animate="show" className="card grid grid-cols-1 divide-y divide-fg/10 xs:grid-cols-3 xs:divide-x xs:divide-y-0">
      {cells.map((c) => (
        <motion.div key={c.label} variants={fadeUp} className="flex items-center justify-between gap-3 px-4 py-3 xs:block sm:px-6 sm:py-4">
          <dt className="text-xs font-medium text-muted">{c.label}</dt>
          <dd className={`break-words text-right xs:mt-1 xs:text-left font-display text-base font-bold tabular sm:text-lg ${c.className}`}>{c.value}</dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}

export default function Transactions() {
  const toast = useToast();
  const { version, invalidate, openCreate, openEdit } = useTransactionModal();
  const { filters, update, reset, hasActive } = useFilters();
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  // Modal yopilish animatsiyasi paytida matn yo'qolib qolmasligi uchun
  const lastDeleted = useRef(null);
  if (toDelete) lastDeleted.current = toDelete;
  const shownDelete = toDelete ?? lastDeleted.current;

  const { data, error, retry, isInitialLoading, loading } = useAsync(
    () =>
      transactionsApi.list({
        month: filters.month === 'all' ? '' : filters.month,
        type: filters.type,
        category: filters.category,
      }),
    [filters.month, filters.type, filters.category, version],
  );

  useEffect(() => {
    if (error && data) toast.error(error.message);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  // Kunlar bo'yicha guruhlash
  const groups = useMemo(() => {
    const map = new Map();
    (data ?? []).forEach((tx) => {
      const day = tx.date.slice(0, 10);
      if (!map.has(day)) map.set(day, []);
      map.get(day).push(tx);
    });
    return [...map.entries()];
  }, [data]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await transactionsApi.remove(toDelete.id);
      toast.success('Yozuv oʻchirildi');
      setToDelete(null);
      invalidate();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.header variants={stagger()} initial="hidden" animate="show" className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.h1 variants={fadeUp} className="text-3xl font-bold sm:text-4xl">
            Tranzaksiyalar
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-1 text-sm text-muted" aria-live="polite">
            {data ? `${data.length} ta yozuv topildi` : 'Yozuvlar yuklanmoqda...'}
          </motion.p>
        </div>
        <motion.div variants={fadeUp} className="hidden md:block">
          <button type="button" onClick={openCreate} className="btn-secondary group">
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
            Yangi yozuv
          </button>
        </motion.div>
      </motion.header>

      <Filters filters={filters} onChange={update} onReset={reset} hasActive={hasActive} />

      {data && data.length > 0 && <Summary items={data} />}

      <section className="card p-2 sm:p-4" aria-label="Yozuvlar roʻyxati" aria-busy={loading}>
        {isInitialLoading && <ListSkeleton />}
        {error && !data && <ErrorState message={error.message} onRetry={retry} />}

        {data && data.length === 0 && (
          <EmptyState
            title={hasActive ? 'Hech narsa topilmadi' : 'Hali hech narsa yoʻq'}
            description={
              hasActive
                ? 'Bu filtrlar boʻyicha yozuv yoʻq. Filtrlarni oʻzgartiring yoki tozalang.'
                : 'Birinchi daromad yoki xarajatingizni qoʻshing.'
            }
            action={
              hasActive ? (
                <button type="button" onClick={reset} className="btn-secondary group">
                  <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" aria-hidden="true" />
                  Filtrlarni tozalash
                </button>
              ) : (
                <button type="button" onClick={openCreate} className="btn-primary group">
                  <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
                  Birinchisini qoʻshish
                </button>
              )
            }
          />
        )}

        {data && data.length > 0 && (
          <div className={`transition-opacity duration-300 ${loading ? 'opacity-60' : ''}`}>
            <AnimatePresence initial={false}>
              {groups.map(([day, items]) => {
                const dayNet = items.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);
                return (
                  <motion.section
                    key={day}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE } }}
                    className="mb-2 last:mb-0"
                    aria-label={formatDayHeading(day)}
                  >
                    <div className="sticky top-16 z-[1] flex items-center justify-between rounded-lg bg-surface/80 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted backdrop-blur">
                      <h2 className="font-sans">{formatDayHeading(day)}</h2>
                      <span className="tabular normal-case">
                        {dayNet === 0 ? formatUZS(0) : formatSigned(dayNet, dayNet > 0 ? 'income' : 'expense')}
                      </span>
                    </div>
                    <ul>
                      <AnimatePresence initial={false} mode="popLayout">
                        {items.map((tx) => (
                          <TransactionItem key={tx.id} transaction={tx} onEdit={openEdit} onDelete={setToDelete} />
                        ))}
                      </AnimatePresence>
                    </ul>
                  </motion.section>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Yozuvni oʻchirasizmi?"
        description="Bu amalni ortga qaytarib boʻlmaydi."
      >
        {shownDelete && (
          <p className="mt-3 rounded-xl bg-fg/[0.05] px-3 py-2 font-medium text-fg">
            {shownDelete.note || getCategory(shownDelete.category).label} —{' '}
            <span className="tabular">{formatSigned(shownDelete.amount, shownDelete.type)}</span>
          </p>
        )}
      </ConfirmDialog>
    </div>
  );
}
