import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import type { AppUser } from '../types';
import { saveProfile } from './db';
import { auth } from './firebase';

const messages: Record<string, string> = {
  'auth/email-already-in-use': 'This email is already registered. Log in instead.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'No connection. Check your network and try again.',
};

export const authMessage = (error: unknown) =>
  (error instanceof FirebaseError && messages[error.code]) ||
  'Something went wrong. Try again.';

const requireAuth = () => {
  if (!auth) throw new Error('Firebase is not configured');
  return auth;
};

export const watchUser = (callback: (user: AppUser | null) => void) => {
  if (!auth) {
    callback(null);
    return () => undefined;
  }
  return onAuthStateChanged(auth, (user) =>
    callback(
      user
        ? { uid: user.uid, name: user.displayName ?? '', email: user.email ?? '' }
        : null,
    ),
  );
};

export const register = async (
  name: string,
  email: string,
  password: string,
): Promise<AppUser> => {
  const { user } = await createUserWithEmailAndPassword(requireAuth(), email, password);
  await updateProfile(user, { displayName: name });
  await saveProfile(user.uid, name, email).catch(() => undefined);
  return { uid: user.uid, name, email };
};

export const login = async (email: string, password: string) => {
  await signInWithEmailAndPassword(requireAuth(), email, password);
};

export const logout = async () => {
  await signOut(requireAuth());
};
