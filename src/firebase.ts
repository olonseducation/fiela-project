import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAuth, signInAnonymously, type User } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyAPhiBykPMlIwGIE3Nc2c9e-FAniGKIJ-8",
  authDomain: "fiela-database.firebaseapp.com",
  projectId: "fiela-database",
  storageBucket: "fiela-database.firebasestorage.app",
  messagingSenderId: "60789783689",
  appId: "1:60789783689:web:09bdeeed933f9e7aa7da58"
};

const app = initializeApp(firebaseConfig);
const teacherApp = initializeApp(firebaseConfig, 'fiela-teacher-access');
const appCheckSiteKey = import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY;

if (appCheckSiteKey) {
  if (import.meta.env.DEV) {
    (self as typeof self & { FIREBASE_APPCHECK_DEBUG_TOKEN?: boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }

  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
    isTokenAutoRefreshEnabled: true
  });
  initializeAppCheck(teacherApp, {
    provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
    isTokenAutoRefreshEnabled: true
  });
} else if (import.meta.env.PROD) {
  console.warn('Firebase App Check is not initialized. Set VITE_FIREBASE_APPCHECK_SITE_KEY before building for production.');
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const teacherAuth = getAuth(teacherApp);
export const teacherDb = getFirestore(teacherApp);

let anonymousUserPromise: Promise<User> | null = null;

export function ensureAnonymousUser(): Promise<User> {
  if (auth.currentUser) return Promise.resolve(auth.currentUser);

  if (!anonymousUserPromise) {
    anonymousUserPromise = signInAnonymously(auth)
      .then(({ user }) => user)
      .finally(() => {
        anonymousUserPromise = null;
      });
  }

  return anonymousUserPromise;
}
