import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';
import type { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  hasCmsPermission,
  ROLE_PERMISSIONS,
  type CmsPermission,
  type StaffRole,
} from '../src/types/cms';

const BOOTSTRAPPED_ADMIN_EMAIL = 'sanaullah786shah92@gmail.com';

const VALID_ROLES = new Set<StaffRole>(Object.keys(ROLE_PERMISSIONS) as StaffRole[]);

function loadProjectId(): string | null {
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) return null;
    const raw = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { projectId?: string };
    if (!raw.projectId || raw.projectId === 'remixed-project-id') return null;
    return raw.projectId;
  } catch {
    return null;
  }
}

function getFirebaseAdminAuth() {
  const projectId = loadProjectId();
  if (!projectId) return null;
  // Project-ID-only init verifies ID tokens via Google public certs — requires NO IAM roles.
  const app = getApps().length ? getApp() : initializeApp({ projectId });
  return getAuth(app);
}

export interface ParsedAllowlistResult {
  configured: boolean;
  parseError: boolean;
  validEntries: Record<string, StaffRole>;
  validEntryCount: number;
  malformedEntryCount: number;
  roleCounts: Record<string, number>;
}

/**
 * Fail-closed parser for STAFF_ROLE_ALLOWLIST_JSON.
 * Accepts strictly a JSON object mapping verified emails to known StaffRole keys.
 */
export function parseStaffAllowlist(rawInput?: string): ParsedAllowlistResult {
  const raw = (rawInput ?? '').trim();
  if (!raw) {
    return {
      configured: false,
      parseError: false,
      validEntries: {},
      validEntryCount: 0,
      malformedEntryCount: 0,
      roleCounts: {},
    };
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        configured: true,
        parseError: true,
        validEntries: {},
        validEntryCount: 0,
        malformedEntryCount: 1,
        roleCounts: {},
      };
    }
    const validEntries: Record<string, StaffRole> = {};
    const roleCounts: Record<string, number> = {};
    let validEntryCount = 0;
    let malformedEntryCount = 0;
    for (const [email, role] of Object.entries(parsed as Record<string, unknown>)) {
      const cleanEmail = email.trim().toLowerCase();
      if (
        cleanEmail.includes('@') &&
        cleanEmail.length >= 5 &&
        !cleanEmail.includes(' ') &&
        typeof role === 'string' &&
        VALID_ROLES.has(role as StaffRole)
      ) {
        validEntries[cleanEmail] = role as StaffRole;
        roleCounts[role] = (roleCounts[role] ?? 0) + 1;
        validEntryCount += 1;
      } else {
        malformedEntryCount += 1;
      }
    }
    return {
      configured: true,
      parseError: false,
      validEntries,
      validEntryCount,
      malformedEntryCount,
      roleCounts,
    };
  } catch {
    return {
      configured: true,
      parseError: true,
      validEntries: {},
      validEntryCount: 0,
      malformedEntryCount: 1,
      roleCounts: {},
    };
  }
}

function loadAllowlist(): Record<string, StaffRole> {
  return parseStaffAllowlist(process.env.STAFF_ROLE_ALLOWLIST_JSON).validEntries;
}

export interface VerifiedStaffContext {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName: string;
  role: StaffRole;
  permissions: readonly CmsPermission[];
}

export interface ServerAuditEntry {
  id: string;
  timestamp: string;
  action: string;
  resource: string;
  outcome: 'success' | 'denied' | 'error';
  httpStatus: number;
  actorUid: string | null;
  actorEmail: string | null;
  actorRole: string | null;
  summary: string;
}

const MAX_AUDIT_ENTRIES = 300;
const auditBuffer: ServerAuditEntry[] = [];

export function recordServerAudit(
  entry: Omit<ServerAuditEntry, 'id' | 'timestamp'>
): ServerAuditEntry {
  const full: ServerAuditEntry = {
    id: `srv-audit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    action: entry.action.slice(0, 80),
    resource: entry.resource.slice(0, 120),
    outcome: entry.outcome,
    httpStatus: entry.httpStatus,
    actorUid: entry.actorUid ? entry.actorUid.slice(0, 128) : null,
    actorEmail: entry.actorEmail ? entry.actorEmail.slice(0, 160) : null,
    actorRole: entry.actorRole ? entry.actorRole.slice(0, 40) : null,
    summary: entry.summary.slice(0, 400),
  };
  auditBuffer.unshift(full);
  if (auditBuffer.length > MAX_AUDIT_ENTRIES) {
    auditBuffer.length = MAX_AUDIT_ENTRIES;
  }
  return full;
}

export function listServerAuditLogs(limit = 50): ServerAuditEntry[] {
  const safeLimit = Math.max(1, Math.min(limit, MAX_AUDIT_ENTRIES));
  return auditBuffer.slice(0, safeLimit);
}

export interface StaffAllowlistSummary {
  configured: boolean;
  validEntryCount: number;
  malformedEntryCount: number;
  parseError: boolean;
  roleCounts: Record<string, number>;
  schemaExample: string;
  validRoles: StaffRole[];
  note: string;
}

export function getStaffAllowlistSummary(): StaffAllowlistSummary {
  const validRoles = Array.from(VALID_ROLES);
  const schemaExample = '{"reviewer@organization.org":"editorial-reviewer","editor@organization.org":"editor"}';
  const result = parseStaffAllowlist(process.env.STAFF_ROLE_ALLOWLIST_JSON);
  if (!result.configured) {
    return {
      configured: false,
      validEntryCount: 0,
      malformedEntryCount: 0,
      parseError: false,
      roleCounts: {},
      schemaExample,
      validRoles,
      note: 'STAFF_ROLE_ALLOWLIST_JSON is not set. Only the bootstrapped verified admin email can access staff routes.',
    };
  }
  if (result.parseError) {
    return {
      configured: true,
      validEntryCount: 0,
      malformedEntryCount: result.malformedEntryCount,
      parseError: true,
      roleCounts: {},
      schemaExample,
      validRoles,
      note: 'STAFF_ROLE_ALLOWLIST_JSON failed validation/parsing and was ignored (fail-closed).',
    };
  }
  return {
    configured: true,
    validEntryCount: result.validEntryCount,
    malformedEntryCount: result.malformedEntryCount,
    parseError: false,
    roleCounts: result.roleCounts,
    schemaExample,
    validRoles,
    note: 'Emails are never returned by this endpoint. Role changes require updating the secret manager and restarting.',
  };
}

export function getFirebaseAuthStatus() {
  const projectId = loadProjectId();
  return {
    configured: Boolean(projectId),
    projectId: projectId ?? null,
    mode: 'firebase-id-token-verification',
    legacyHeaderAuthDisabled: true,
    revocationCheckAvailable: false,
    adminSdkFirestoreWritesAvailable: false,
    allowlistConfigured: Boolean(process.env.STAFF_ROLE_ALLOWLIST_JSON?.trim()),
    note: 'Verifies Firebase Auth Bearer ID tokens via Google public keys (signature, issuer, audience, expiry — no IAM key required). Token revocation checks and Admin SDK Firestore reads/writes require IAM privileges unavailable on Starter Tier.',
  };
}

function resolveStaffRole(decoded: DecodedIdToken): StaffRole | null {
  const email = (decoded.email ?? '').trim().toLowerCase();
  const verified = decoded.email_verified === true;
  if (!verified || !email) return null;

  if (email === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return 'super-admin';
  }

  const allowlist = loadAllowlist();
  if (allowlist[email]) {
    return allowlist[email];
  }

  const claimRole = decoded.role;
  if (typeof claimRole === 'string' && VALID_ROLES.has(claimRole as StaffRole)) {
    return claimRole as StaffRole;
  }

  return null;
}

export interface AuthenticatedRequest extends Request {
  staff?: VerifiedStaffContext;
}

/**
 * Strict server-side Firebase ID token authentication + RBAC permission middleware.
 * Rejects missing/invalid/expired tokens with HTTP 401 and unauthorized roles with HTTP 403.
 * Never trusts client-supplied role headers (such as X-Academy-Staff-Role).
 */
export function requireStaffPermission(permission?: CmsPermission) {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      recordServerAudit({
        action: 'auth.verify',
        resource: req.path,
        outcome: 'denied',
        httpStatus: 401,
        actorUid: null,
        actorEmail: null,
        actorRole: null,
        summary: 'Missing Authorization Bearer token.',
      });
      res.status(401).json({
        ok: false,
        error: 'Authentication required. Sign in with an authorized staff account.',
      });
      return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!token || token.length > 8192) {
      res.status(401).json({
        ok: false,
        error: 'Invalid Authorization Bearer token.',
      });
      return;
    }

    const adminAuth = getFirebaseAdminAuth();
    if (!adminAuth) {
      recordServerAudit({
        action: 'auth.verify',
        resource: req.path,
        outcome: 'error',
        httpStatus: 503,
        actorUid: null,
        actorEmail: null,
        actorRole: null,
        summary: 'Firebase project ID is not configured on server.',
      });
      res.status(503).json({
        ok: false,
        error: 'Firebase Authentication is not configured on the server.',
      });
      return;
    }

    let decoded: DecodedIdToken;
    try {
      decoded = await adminAuth.verifyIdToken(token);
    } catch {
      recordServerAudit({
        action: 'auth.verify',
        resource: req.path,
        outcome: 'denied',
        httpStatus: 401,
        actorUid: null,
        actorEmail: null,
        actorRole: null,
        summary: 'Rejected invalid or expired Firebase ID token.',
      });
      res.status(401).json({
        ok: false,
        error: 'Invalid or expired authentication token. Please sign in again.',
      });
      return;
    }

    const role = resolveStaffRole(decoded);
    if (!role) {
      recordServerAudit({
        action: 'auth.rbac',
        resource: req.path,
        outcome: 'denied',
        httpStatus: 403,
        actorUid: decoded.uid,
        actorEmail: decoded.email ?? null,
        actorRole: null,
        summary: 'Authenticated account is not authorized as verified staff.',
      });
      res.status(403).json({
        ok: false,
        error: 'Forbidden: your account does not have verified staff permissions.',
      });
      return;
    }

    if (permission && !hasCmsPermission(role, permission)) {
      recordServerAudit({
        action: 'auth.permission',
        resource: req.path,
        outcome: 'denied',
        httpStatus: 403,
        actorUid: decoded.uid,
        actorEmail: decoded.email ?? null,
        actorRole: role,
        summary: `Role "${role}" denied missing permission "${permission}".`,
      });
      res.status(403).json({
        ok: false,
        error: `Forbidden: role "${role}" lacks "${permission}" permission.`,
      });
      return;
    }

    req.staff = {
      uid: decoded.uid,
      email: decoded.email ?? '',
      emailVerified: decoded.email_verified === true,
      displayName: (decoded.name as string | undefined) ?? decoded.email ?? 'Staff Member',
      role,
      permissions: ROLE_PERMISSIONS[role],
    };
    next();
  };
}
