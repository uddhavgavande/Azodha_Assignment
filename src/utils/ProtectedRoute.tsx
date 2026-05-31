import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireComplete?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireComplete = false,
}) => {
  const { isAuthenticated } = useSelector((state: any) => state.auth);
  const { completed } = useSelector((state: any) => state.onboarding);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requireComplete && !completed) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
};
