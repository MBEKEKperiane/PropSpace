import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingState from './LoadingState';

export default function ProtectedRoute({ children }) {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) {
    return <LoadingState label="Checking your session..." />;
  }

  if (!user) {
    // Seamlessly push unauthenticated visitors back to the login terminal,
    // remembering where they were headed.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
