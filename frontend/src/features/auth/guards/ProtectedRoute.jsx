import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const target = location.pathname.replace(/^\//, '');
    return <Navigate to={`/auth?redirect=${encodeURIComponent(target)}`} replace />;
  }

  return children;
}
