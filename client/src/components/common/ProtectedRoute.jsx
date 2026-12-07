import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PageLoader from './PageLoader';

export default function ProtectedRoute({ children }) {
  const { adminUser, loading } = useAuth();

  if (loading) return <PageLoader label="Verifying Resort Desk Credentials..." />;
  if (!adminUser) return <Navigate to="/admin/login" replace />;

  return children;
}