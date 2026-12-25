import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/app-context';

export const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const { user, ready } = useApp();
  if (!ready) return <p className="state">Checking your account…</p>;
  return user ? children : <Navigate to="/" replace />;
};
