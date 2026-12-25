import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const env = import.meta.env;

export const databaseURL: string = (env.VITE_FIREBASE_DATABASE_URL ?? '').replace(
  /\/$/,
  '',
);
export const isConfigured = Boolean(env.VITE_FIREBASE_API_KEY && databaseURL);

const app = isConfigured
  ? initializeApp({
      apiKey: env.VITE_FIREBASE_API_KEY,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
      databaseURL,
      projectId: env.VITE_FIREBASE_PROJECT_ID,
      appId: env.VITE_FIREBASE_APP_ID,
    })
  : null;

export const auth = app ? getAuth(app) : null;
export const database = app ? getDatabase(app) : null;
