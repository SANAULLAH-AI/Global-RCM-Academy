import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  auth,
  authorizedAdminFetch,
  mapFirebaseAuthError,
  signInStaffWithGoogle,
  signOutStaff,
  testFirestoreConnection,
} from '../lib/firebase';
import type { CmsPermission, StaffRole } from '../types/cms';
import type { UserRole } from '../types/models';

export interface AuthenticatedStaffInfo {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName: string;
  role: StaffRole;
  permissions: readonly CmsPermission[];
}

interface AuthRoleContextValue {
  role: UserRole;
  authReady: boolean;
  firebaseUser: User | null;
  staff: AuthenticatedStaffInfo | null;
  authError: string | null;
  firestoreConnected: boolean | null;
  signInStaff: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  setRole: (role: UserRole) => void;
  unlockStaffDemo: () => void;
  lockStaffDemo: () => void;
}

const AuthRoleContext = createContext<AuthRoleContextValue | null>(null);

/**
 * Firebase-backed staff authentication context.
 * Public and learner routes remain 100% open-access without sign-in.
 * Admin access requires a verified Firebase ID token accepted by /api/admin/me.
 */
export function AuthRoleProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [staff, setStaff] = useState<AuthenticatedStaffInfo | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [firestoreConnected, setFirestoreConnected] = useState<boolean | null>(null);

  useEffect(() => {
    void testFirestoreConnection().then(setFirestoreConnected);
  }, []);

  const verifyWithServer = useCallback(async (user: User | null) => {
    if (!user) {
      setStaff(null);
      setAuthError(null);
      return;
    }
    try {
      const resp = await authorizedAdminFetch('/api/admin/me');
      if (resp.ok) {
        const data = (await resp.json()) as { ok: boolean; staff: AuthenticatedStaffInfo };
        setStaff(data.staff);
        setAuthError(null);
      } else {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        setStaff(null);
        setAuthError(
          err.error ?? 'Signed-in account does not have authorized staff permissions.'
        );
      }
    } catch {
      setStaff(null);
      setAuthError('Unable to reach server for staff token verification.');
    }
  }, []);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      void verifyWithServer(user).finally(() => setAuthReady(true));
    });
    return unsubscribe;
  }, [verifyWithServer]);

  const signInStaff = useCallback(async () => {
    setAuthError(null);
    try {
      const user = await signInStaffWithGoogle();
      setFirebaseUser(user);
      await verifyWithServer(user);
    } catch (error) {
      setAuthError(mapFirebaseAuthError(error));
    }
  }, [verifyWithServer]);

  const signOutAdmin = useCallback(async () => {
    await signOutStaff();
    setFirebaseUser(null);
    setStaff(null);
    setAuthError(null);
  }, []);

  const role: UserRole = staff ? 'staff' : 'learner';

  // Legacy method names retained for type compatibility; no longer bypass auth.
  const setRole = useCallback((_next: UserRole) => {}, []);
  const unlockStaffDemo = useCallback(() => {
    void signInStaff();
  }, [signInStaff]);
  const lockStaffDemo = useCallback(() => {
    void signOutAdmin();
  }, [signOutAdmin]);

  return (
    <AuthRoleContext.Provider
      value={{
        role,
        authReady,
        firebaseUser,
        staff,
        authError,
        firestoreConnected,
        signInStaff,
        signOutAdmin,
        setRole,
        unlockStaffDemo,
        lockStaffDemo,
      }}
    >
      {children}
    </AuthRoleContext.Provider>
  );
}

export function useAuthRole() {
  const ctx = useContext(AuthRoleContext);
  if (!ctx) throw new Error('useAuthRole must be used inside AuthRoleProvider');
  return ctx;
}
