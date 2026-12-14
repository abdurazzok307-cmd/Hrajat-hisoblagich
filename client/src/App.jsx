import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Background from './components/layout/Background';
import PageLoader from './components/layout/PageLoader';
import { AdminRoute, GuestRoute, ProtectedRoute } from './components/layout/RouteGuards';
import SplashScreen from './components/layout/SplashScreen';
import { useAuth } from './context/AuthContext';
import { pageTransition } from './lib/motion';

// Sahifalar alohida bo'laklarda yuklanadi (code splitting)
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Transactions = lazy(() => import('./pages/Transactions'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Admin = lazy(() => import('./pages/Admin'));
const NotFound = lazy(() => import('./pages/NotFound'));

const SPLASH_KEY = 'xh-splash-seen';
const SPLASH_DURATION = 1300;

/** Splash sessiyada bir marta ko'rsatiladi; auth tekshiruvi tugaguncha ham turadi */
function useSplash(authLoading) {
  const [timerDone, setTimerDone] = useState(() => Boolean(sessionStorage.getItem(SPLASH_KEY)));

  useEffect(() => {
    if (timerDone) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SPLASH_KEY, '1');
      setTimerDone(true);
    }, reduce ? 300 : SPLASH_DURATION);
    return () => window.clearTimeout(timer);
  }, [timerDone]);

  return !timerDone || authLoading;
}

/** Auth sahifalari o'zaro o'tganda animatsiya; ilova ichidagi o'tishlarni AppLayout boshqaradi */
const routeGroup = (pathname) => (['/login', '/register'].includes(pathname) ? pathname : 'app');

export default function App() {
  const location = useLocation();
  const { status } = useAuth();
  const showSplash = useSplash(status === 'loading');

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.4, 0, 0.2, 1] }}>
      <Background />

      <AnimatePresence>{showSplash && <SplashScreen key="splash" />}</AnimatePresence>

      {status !== 'loading' && (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={routeGroup(location.pathname)} {...pageTransition}>
            <Suspense fallback={<PageLoader />}>
              <Routes location={location}>
                <Route element={<GuestRoute />}>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                </Route>
                <Route element={<ProtectedRoute />}>
                  <Route element={<AppLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="transactions" element={<Transactions />} />
                    <Route element={<AdminRoute />}>
                      <Route path="admin" element={<Admin />} />
                    </Route>
                  </Route>
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      )}
    </MotionConfig>
  );
}
