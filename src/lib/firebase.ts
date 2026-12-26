import { initializeApp, getApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const viteEnv = (import.meta as { env?: Record<string, string | undefined> }).env;
const nodeEnv =
  typeof process !== 'undefined' && process.env ? process.env : undefined;
const resolvedApiKey =
  (viteEnv?.VITE_FIREBASE_API_KEY ?? '').trim() ||
  (nodeEnv?.VITE_FIREBASE_API_KEY ?? '').trim() ||
  (firebaseConfig.apiKey ?? '').trim();

export const FIREBASE_CONFIGURED = Boolean(resolvedApiKey);

if (!FIREBASE_CONFIGURED) {
  console.warn(
    'Firebase Web API key is missing. Public learning remains available; set VITE_FIREBASE_API_KEY in .env or your deployment environment to enable Google Sign-In and cloud sync.'
  );
}

const resolvedFirebaseConfig = {
  ...firebaseConfig,
  apiKey: resolvedApiKey,
};

const app = FIREBASE_CONFIGURED
  ? getApps().length
    ? getApp()
    : initializeApp(resolvedFirebaseConfig)
  : null;

export const db = app
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : (null as unknown as ReturnType<typeof getFirestore>);
export const auth = app
  ? getAuth(app)
  : (null as unknown as ReturnType<typeof getAuth>);
export const googleProvider = new GoogleAuthProvider();
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const FIRESTORE_DATABASE_ID = firebaseConfig.firestoreDatabaseId;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth?.currentUser ?? null;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionProbePromise: Promise<boolean> | null = null;

/**
 * Startup Firestore connectivity probe using getDocFromServer as specified
 * by the Firebase integration guidelines. Safe for anonymous public visitors.
 */
export function testFirestoreConnection(): Promise<boolean> {
  if (!FIREBASE_CONFIGURED || !db) {
    return Promise.resolve(false);
  }
  if (!connectionProbePromise) {
    connectionProbePromise = (async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
        return true;
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error('Firestore client is offline. Please verify Firebase configuration.');
          return false;
        }
        // Missing doc or permission response still confirms network reachability to Firestore
        return true;
      }
    })();
  }
  return connectionProbePromise;
}

export function mapFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '')
      : '';
  switch (code) {
    case 'auth/popup-blocked':
      return 'Browser blocked the Google sign-in popup. Allow popups for this site and try again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing authentication.';
    case 'auth/cancelled-popup-request':
      return 'A previous sign-in request was cancelled. Please click Sign In again.';
    case 'auth/unauthorized-domain':
      return 'This domain is not yet authorized in Firebase Authentication settings.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Google Authentication. Check your connection and retry.';
    case 'auth/invalid-api-key':
      return 'Firebase Web API key is missing or invalid. Set VITE_FIREBASE_API_KEY in your environment.';
    case 'auth/user-disabled':
      return 'This account has been disabled in Firebase Authentication.';
    default:
      return error instanceof Error ? error.message : 'Google sign-in was cancelled or failed.';
  }
}

export function isSafeReturnPath(candidate: string | null | undefined, fallback = '/'): string {
  if (!candidate || typeof candidate !== 'string') return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  return trimmed;
}

export async function signInStaffWithGoogle(): Promise<User> {
  if (!FIREBASE_CONFIGURED || !auth) {
    throw new Error('Firebase Web API key is missing. Set VITE_FIREBASE_API_KEY in your environment to enable sign-in.');
  }
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function signOutStaff(): Promise<void> {
  if (!auth) return;
  await firebaseSignOut(auth);
}

export async function getStaffIdToken(forceRefresh = false): Promise<string | null> {
  if (!auth?.currentUser) return null;
  return auth.currentUser.getIdToken(forceRefresh);
}

export async function authorizedAdminFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const token = await getStaffIdToken(false);
  const headers = new Headers(init.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const firstResp = await fetch(input, { ...init, headers });
  // On 401 with an active session, attempt one forced token refresh before failing.
  if (firstResp.status === 401 && auth?.currentUser) {
    const refreshed = await getStaffIdToken(true);
    if (refreshed && refreshed !== token) {
      const retryHeaders = new Headers(init.headers);
      retryHeaders.set('Authorization', `Bearer ${refreshed}`);
      if (init.body && !retryHeaders.has('Content-Type')) {
        retryHeaders.set('Content-Type', 'application/json');
      }
      return fetch(input, { ...init, headers: retryHeaders });
    }
  }
  return firstResp;
}
