import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { PrivateRoute } from './components/PrivateRoute';
import { isConfigured } from './services/firebase';

const Home = lazy(() => import('./pages/Home'));
const Teachers = lazy(() => import('./pages/Teachers'));
const Favorites = lazy(() => import('./pages/Favorites'));

export const App = () => (
  <>
    <Header />
    {!isConfigured && (
      <p className="setup" role="alert">
        Firebase is not configured. Copy .env.example to .env and add your project keys.
      </p>
    )}
    <Suspense fallback={<p className="state">Loading…</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route
          path="/favorites"
          element={
            <PrivateRoute>
              <Favorites />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  </>
);
