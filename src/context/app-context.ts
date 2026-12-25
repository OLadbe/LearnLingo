import { createContext, useContext } from 'react';
import type { AppUser } from '../types';

export type AuthMode = 'login' | 'register';

export interface AppContextValue {
  user: AppUser | null;
  ready: boolean;
  favorites: string[];
  favoritesReady: boolean;
  toggleFavorite: (id: string) => void;
  openAuth: (mode: AuthMode) => void;
  logout: () => void;
  notify: (message: string) => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

export const useApp = () => {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
};
