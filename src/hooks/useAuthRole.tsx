import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { UserRole } from '../types/models';

interface AuthRoleContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  unlockStaffDemo: () => void;
  lockStaffDemo: () => void;
}

const AuthRoleContext = createContext<AuthRoleContextValue | null>(null);

/**
 * Frontend-only role state for Milestone 2 navigation architecture.
 * Production builds will replace this strictly with server-verified
 * Firebase Authentication custom claims and Firestore security rules.
 */
export function AuthRoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<UserRole>('learner');

  const setRole = useCallback((next: UserRole) => setRoleState(next), []);
  const unlockStaffDemo = useCallback(() => setRoleState('staff'), []);
  const lockStaffDemo = useCallback(() => setRoleState('learner'), []);

  return (
    <AuthRoleContext.Provider value={{ role, setRole, unlockStaffDemo, lockStaffDemo }}>
      {children}
    </AuthRoleContext.Provider>
  );
}

export function useAuthRole() {
  const ctx = useContext(AuthRoleContext);
  if (!ctx) throw new Error('useAuthRole must be used inside AuthRoleProvider');
  return ctx;
}
