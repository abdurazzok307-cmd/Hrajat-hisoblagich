import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { transactionsApi } from '../api/transactions';
import BalanceCard from '../components/dashboard/BalanceCard';
import DashboardSkeleton, { ChartsSkeleton } from '../components/dashboard/DashboardSkeleton';
import StatCard from '../components/dashboard/StatCard';
import OnboardingTour from '../components/onboarding/OnboardingTour';
import TransactionItem from '../components/transactions/TransactionItem';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import MonthSwitcher from '../components/ui/MonthSwitcher';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTransactionModal } from '../context/TransactionModalContext';
import { useAsync } from '../hooks/useAsync';
import { currentMonth, formatMonth } from '../lib/format';
import { fadeUp, revealProps, stagger } from '../lib/motion';

const DashboardCharts = lazy(() => import('../components/dashboard/DashboardCharts'));

const greeting = () => {
  const h = new Date().getHours();
  if (h < 5) return 'Xayrli tun';
  if (h < 12) return 'Xayrli tong';
  if (h < 18) return 'Xayrli kun';
  return 'Xayrli kech';
};

export default function Dashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const { version, openCreate, openEdit } = useTransactionModal();
  const [month, setMonth] = useState(currentMonth);

  const { data, error, retry, isInitialLoading } = useAsync(
    () =>
      Promise.all([transactionsApi.stats(month), transactionsApi.list({ month, limit: 5 })]).then(([stats, recent]) => ({
        stats,
        recent,
      })),
    [month, version],
  );

  // Ma'lumot bor, lekin yangilashda xato bo'lsa — toast bilan bildiramiz
  useEffect(() => {
    if (error && data) toast.error(error.message);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  const firstName = user?.name?.split(' ')[0] ?? '';
  const isBrandNew = data && data.stats.totalIncome === 0 && data.stats.totalExpense === 0;

  return (
    <div className="space-y-6 sm:space-y-8">
      <motion.header variants={stagger()} initial="hidden" animate="show" className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <motion.p variants={fadeUp} className="text-sm font-medium text-muted">
            {greeting()}, {firstName} 👋
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-1 text-3xl font-bold sm:text-4xl">
            Moliyaviy <span className="text-gradient">holatingiz</span>
          </motion.h1>
        </div>
        <motion.div variants={fadeUp}>
          <MonthSwitcher value={month} onChange={setMonth} />
        </motion.div>
      </motion.header>

      {isInitialLoading && <DashboardSkeleton />}
      {error && !data && <ErrorState message={error.message} onRetry={retry} />}

      {data && (
        <>
          <motion.div variants={stagger()} initial="hidden" animate="show" className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
            <BalanceCard
              balance={data.stats.balance}
              monthIncome={data.stats.monthIncome}
              monthExpense={data.stats.monthExpense}
              month={data.stats.month}
            />
            <StatCard type="income" value={data.stats.monthIncome} month={data.stats.month} />
            <StatCard type="expense" value={data.stats.monthExpense} month={data.stats.month} />
          </motion.div>

          <Suspense fallback={<ChartsSkeleton />}>
            <DashboardCharts stats={data.stats} />
          </Suspense>

          <motion.section {...revealProps} variants={fadeUp} className="card p-4 sm:p-6" aria-labelledby="recent-title">
            <div className="mb-2 flex items-center justify-between gap-4 px-2">
              <div>
                <h2 id="recent-title" className="text-lg font-semibold">
                  Soʻnggi yozuvlar
                </h2>
                <p className="text-sm text-muted">{formatMonth(month)}</p>
              </div>
              {data.recent.length > 0 && (
                <Link to={`/transactions?month=${month}`} className="link group inline-flex items-center gap-1 text-sm">
                  Barchasi
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              )}
            </div>

            {data.recent.length === 0 ? (
              <EmptyState
                compact={!isBrandNew}
                title={isBrandNew ? 'Hali hech narsa yoʻq' : 'Bu oyda yozuv yoʻq'}
                description={
                  isBrandNew
                    ? 'Birinchi daromad yoki xarajatingizni qoʻshing — statistika va grafiklar avtomatik paydo boʻladi.'
                    : 'Shu oy uchun daromad yoki xarajat qoʻshing.'
                }
                action={
                  <button type="button" onClick={openCreate} className="btn-primary group">
                    <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
                    Birinchisini qoʻshish
                  </button>
                }
              />
            ) : (
              <ul className="space-y-1">
                <AnimatePresence initial={false} mode="popLayout">
                  {data.recent.map((tx) => (
                    <TransactionItem key={tx.id} transaction={tx} onEdit={openEdit} showDate />
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </motion.section>

          <OnboardingTour enabled={!isInitialLoading} />
        </>
      )}
    </div>
  );
}
