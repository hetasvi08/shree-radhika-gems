import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'customer' | 'admin' | 'dealer';
  redirectTo?: string;
}

export const ProtectedRoute = ({ children, requiredRole, redirectTo }: ProtectedRouteProps) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const fallbackRedirect = redirectTo ?? (requiredRole === 'admin' ? '/admin/login' : '/login');

  if (!user) {
    return <Navigate to={fallbackRedirect} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={fallbackRedirect} replace />;
  }

  return <>{children}</>;
};
