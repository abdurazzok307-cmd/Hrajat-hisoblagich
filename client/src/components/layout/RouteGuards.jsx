import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/** Faqat tizimga kirgan foydalanuvchilar uchun */
export function ProtectedRoute() {
  const { status } = useAuth();
  const location = useLocation();
  if (status === 'loading') return null;
  if (status !== 'authenticated') return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}

/** Login/Register — kirgan foydalanuvchini bosh sahifaga yo'naltiradi */
export function GuestRoute() {
  const { status } = useAuth();
  const location = useLocation();
  if (status === 'loading') return null;
  if (status === 'authenticated') return <Navigate to={location.state?.from?.pathname ?? '/'} replace />;
  return <Outlet />;
}
