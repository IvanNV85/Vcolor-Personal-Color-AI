import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Spinner } from '../../../components/ui';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner size="md" />
      </div>
    );
  }

  if (!isAuthenticated) {
    const target = location.pathname.replace(/^\//, '');
    return <Navigate to={`/auth?redirect=${encodeURIComponent(target)}`} replace />;
  }

  return children;
}
