import { motion } from 'framer-motion';
import { Activity, Lock, ReceiptText, Search, UserPlus, Users } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { adminApi } from '../api/admin';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import Skeleton from '../components/ui/Skeleton';
import Spinner from '../components/ui/Spinner';
import { useAsync } from '../hooks/useAsync';
import { formatDate, formatNumber, formatRelative } from '../lib/format';
import { fadeUp, stagger } from '../lib/motion';

const SEARCH_DELAY_MS = 300;

function StatTile({ icon: Icon, label, value, hint, chip }) {
  return (
    <motion.section variants={fadeUp} className="card-interactive group p-5 sm:p-6" aria-label={label}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-sans text-sm font-medium text-muted">{label}</h2>
        <span className={`card-media flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${chip}`}>
          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold">{formatNumber(value)}</p>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </motion.section>
  );
}

/** So'nggi 14 kundagi ro'yxatdan o'tishlar — bitta seriya, oddiy ustunlar */
function SignupsChart({ data }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <motion.section variants={fadeUp} className="card p-5 sm:p-6" aria-labelledby="signups-title">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="signups-title" className="text-base font-semibold">
          Roʻyxatdan oʻtishlar
        </h2>
        <p className="text-xs text-muted">Soʻnggi 14 kun · jami {formatNumber(total)}</p>
      </div>

      <div className="mt-6 flex h-32 items-end gap-[2px]" aria-hidden="true">
        {data.map((d) => (
          <div key={d.day} className="group relative flex h-full flex-1 flex-col justify-end">
            <div
              className="rounded-t bg-brand-2 transition-opacity duration-300 group-hover:opacity-80"
              style={{ height: d.count ? `${Math.max(6, (d.count / max) * 100)}%` : '2px', opacity: d.count ? 1 : 0.25 }}
            />
            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded-lg bg-fg px-2 py-1 text-xs font-medium text-bg opacity-0 shadow-card transition-opacity duration-200 group-hover:opacity-100">
              {formatDate(d.day)}: {d.count}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-muted" aria-hidden="true">
        <span>{formatDate(data[0].day)}</span>
        <span>Bugun</span>
      </div>

      <table className="sr-only">
        <caption>Kunlar boʻyicha roʻyxatdan oʻtishlar</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.day}>
              <th scope="row">{formatDate(d.day)}</th>
              <td>{d.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.section>
  );
}

function OverviewSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6" role="status" aria-label="Maʼlumotlar yuklanmoqda">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card p-6">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-5 h-8 w-16" />
          </div>
        ))}
      </div>
      <Skeleton className="h-52 rounded-2xl" />
    </div>
  );
}

/** Foydalanuvchilar ro'yxati: qidiruv + "Ko'proq yuklash" */
function useUserList(search) {
  const [state, setState] = useState({ items: [], page: 0, total: 0, hasMore: false, loading: true, error: null });

  const load = useCallback(
    (page) => {
      setState((s) => ({ ...s, loading: true, error: null }));
      return adminApi
        .users({ search, page })
        .then((res) =>
          setState((s) => ({
            items: page === 1 ? res.users : [...s.items, ...res.users],
            page,
            total: res.total,
            hasMore: res.hasMore,
            loading: false,
            error: null,
          })),
        )
        .catch((error) => setState((s) => ({ ...s, loading: false, error })));
    },
    [search],
  );

  useEffect(() => {
    load(1);
  }, [load]);

  return { ...state, loadMore: () => load(state.page + 1), retry: () => load(state.page || 1) };
}

function UserRow({ user }) {
  return (
    <tr className="border-t border-fg/[0.06] transition-colors duration-300 hover:bg-fg/[0.03]">
      <td className="py-3 pl-6 pr-4">
        <p className="max-w-[16rem] truncate font-medium">{user.name}</p>
        <p className="max-w-[16rem] truncate text-xs text-muted">{user.email}</p>
      </td>
      <td className="px-4 py-3 text-muted">{formatDate(user.createdAt)}</td>
      <td className="px-4 py-3 text-muted">{formatRelative(user.lastSeenAt)}</td>
      <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatNumber(user.transactionCount)}</td>
      <td className="py-3 pl-4 pr-6 text-muted">{formatRelative(user.lastTransactionAt)}</td>
    </tr>
  );
}

function UserCard({ user }) {
  return (
    <li className="border-t border-fg/[0.06] px-4 py-4 first:border-t-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
        <span className="shrink-0 rounded-lg bg-fg/[0.06] px-2 py-1 text-xs font-semibold tabular-nums">
          {formatNumber(user.transactionCount)} ta yozuv
        </span>
      </div>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <div>
          <dt className="text-muted">Qoʻshilgan</dt>
          <dd>{formatDate(user.createdAt)}</dd>
        </div>
        <div>
          <dt className="text-muted">Oxirgi faollik</dt>
          <dd>{formatRelative(user.lastSeenAt)}</dd>
        </div>
      </dl>
    </li>
  );
}

function UsersSection() {
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const list = useUserList(search);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(query.trim()), SEARCH_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [query]);

  const firstLoad = list.loading && list.page === 0;

  return (
    <motion.section variants={fadeUp} className="card overflow-hidden" aria-labelledby="users-title">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 id="users-title" className="text-base font-semibold">
            Foydalanuvchilar
          </h2>
          <p className="text-xs text-muted" aria-live="polite">
            {firstLoad ? 'Yuklanmoqda...' : `${formatNumber(list.total)} ta topildi`}
          </p>
        </div>
        <div className="group relative sm:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted transition-colors duration-300 group-focus-within:text-brand-2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ism yoki email boʻyicha qidirish"
            aria-label="Foydalanuvchilarni qidirish"
            className="input pl-11"
          />
        </div>
      </div>

      {list.error && list.items.length === 0 ? (
        <div className="p-4 pt-0 sm:p-6 sm:pt-0">
          <ErrorState message={list.error.message} onRetry={list.retry} />
        </div>
      ) : firstLoad ? (
        <div className="space-y-3 p-4 pt-0 sm:p-6 sm:pt-0" role="status" aria-label="Roʻyxat yuklanmoqda">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-12 rounded-xl" />
          ))}
        </div>
      ) : list.items.length === 0 ? (
        <EmptyState
          compact
          title={search ? 'Hech kim topilmadi' : 'Hali foydalanuvchilar yoʻq'}
          description={search ? 'Boshqa ism yoki email bilan qidirib koʻring.' : 'Birinchi foydalanuvchi roʻyxatdan oʻtganda shu yerda koʻrinadi.'}
        />
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="py-3 pl-6 pr-4 font-medium">Foydalanuvchi</th>
                  <th scope="col" className="px-4 py-3 font-medium">Qoʻshilgan</th>
                  <th scope="col" className="px-4 py-3 font-medium">Oxirgi faollik</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Yozuvlar</th>
                  <th scope="col" className="py-3 pl-4 pr-6 font-medium">Oxirgi yozuv</th>
                </tr>
              </thead>
              <tbody>
                {list.items.map((u) => (
                  <UserRow key={u.id} user={u} />
                ))}
              </tbody>
            </table>
          </div>
          <ul className="md:hidden">
            {list.items.map((u) => (
              <UserCard key={u.id} user={u} />
            ))}
          </ul>

          {(list.hasMore || list.error) && (
            <div className="flex justify-center border-t border-fg/[0.06] p-4">
              <button type="button" onClick={list.error ? list.retry : list.loadMore} disabled={list.loading} className="btn-secondary">
                {list.loading && <Spinner className="h-4 w-4" />}
                {list.error ? 'Qayta urinish' : 'Koʻproq yuklash'}
              </button>
            </div>
          )}
        </>
      )}
    </motion.section>
  );
}

export default function Admin() {
  const overview = useAsync(() => adminApi.overview(), []);
  const data = overview.data;

  return (
    <div className="space-y-6">
      <motion.header variants={stagger()} initial="hidden" animate="show">
        <motion.h1 variants={fadeUp} className="text-3xl font-bold sm:text-4xl">
          Admin panel
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Faqat faollik koʻrinadi — foydalanuvchilarning summalari maxfiy qoladi.
        </motion.p>
      </motion.header>

      {overview.isInitialLoading ? (
        <OverviewSkeleton />
      ) : overview.error && !data ? (
        <ErrorState message={overview.error.message} onRetry={overview.retry} />
      ) : (
        <motion.div variants={stagger()} initial="hidden" animate="show" className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            <StatTile
              icon={Users}
              label="Foydalanuvchilar"
              value={data.users.total}
              hint={`7 kunda +${formatNumber(data.users.new7d)}`}
              chip="bg-brand-2/15 text-brand-2"
            />
            <StatTile
              icon={Activity}
              label="Faol (24 soat)"
              value={data.users.active24h}
              hint={`7 kunda ${formatNumber(data.users.active7d)} kishi`}
              chip="bg-income/15 text-income-fg"
            />
            <StatTile
              icon={UserPlus}
              label="Yangi (24 soat)"
              value={data.users.new24h}
              hint="Roʻyxatdan oʻtganlar"
              chip="bg-cat-transport/15 text-cat-transport"
            />
            <StatTile
              icon={ReceiptText}
              label="Jami yozuvlar"
              value={data.transactions.total}
              hint={`24 soatda +${formatNumber(data.transactions.last24h)}`}
              chip="bg-warning/15 text-warning-fg"
            />
          </div>
          <SignupsChart data={data.signupsByDay} />
          <UsersSection />
        </motion.div>
      )}
    </div>
  );
}
