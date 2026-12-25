import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AuthModal } from '../components/AuthModal';
import * as authService from '../services/auth';
import { fetchFavoriteIds, saveFavorite } from '../services/db';
import type { AppUser } from '../types';
import { AppContext, type AuthMode } from './app-context';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<{ uid: string; ids: string[] } | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [toast, setToast] = useState('');
  const uid = user?.uid;
  const favoritesReady = Boolean(uid) && saved?.uid === uid;
  const favorites = saved && favoritesReady ? saved.ids : [];

  useEffect(
    () =>
      authService.watchUser((next) => {
        setUser((previous) =>
          next && previous?.uid === next.uid && !next.name ? previous : next,
        );
        setReady(true);
      }),
    [],
  );

  useEffect(() => {
    setSaved(null);
    if (!uid) return;
    let active = true;
    fetchFavoriteIds(uid)
      .then((ids) => {
        if (active) setSaved({ uid, ids });
      })
      .catch(() => {
        if (active) setToast('Favorites could not be loaded. Reload the page.');
      });
    return () => {
      active = false;
    };
  }, [uid]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const apply = useCallback((owner: string, id: string, on: boolean) => {
    setSaved((current) => {
      if (current?.uid !== owner) return current;
      const others = current.ids.filter((item) => item !== id);
      return { uid: owner, ids: on ? [...others, id] : others };
    });
  }, []);

  const toggleFavorite = (id: string) => {
    if (!uid) {
      setToast('Log in or register to add teachers to favorites.');
      return;
    }
    if (!favoritesReady) return;
    const active = !favorites.includes(id);
    apply(uid, id, active);
    saveFavorite(uid, id, active).catch(() => {
      apply(uid, id, !active);
      setToast('Favorite was not saved. Try again.');
    });
  };

  const logout = () => {
    authService.logout().catch(() => setToast('Log out failed. Try again.'));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        ready,
        favorites,
        favoritesReady,
        toggleFavorite,
        openAuth: setAuthMode,
        logout,
        notify: setToast,
      }}
    >
      {children}
      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onRegistered={setUser}
        />
      )}
      <div className="toast-region" role="status">
        {toast && <p className="toast">{toast}</p>}
      </div>
    </AppContext.Provider>
  );
};
