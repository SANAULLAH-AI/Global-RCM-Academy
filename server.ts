import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  applyCmsGovernanceOverlay,
  checkRateLimit,
  getCmsGovernanceStatus,
  getTutorAdminState,
  getTutorHealth,
  handleTutorAsk,
  updateTutorAdminConfig,
} from './server/tutorService';
import type {
  TutorAskRequest,
  TutorExplanationLevel,
  TutorInteractionMode,
  TutorJurisdictionFilter,
} from './src/types/tutor';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const VALID_MODES = new Set<TutorInteractionMode>([
  'explain-concept',
  'simple-english',
  'compare-concepts',
  'explain-workflow',
  'practical-example',
  'learning-plan',
  'assessment-review',
  'recommend-lessons',
  'interview-prep',
  'terminology',
  'revision-summary',
  'revision-questions',
]);

const VALID_LEVELS = new Set<TutorExplanationLevel>([
  'simple',
  'beginner',
  'intermediate',
  'professional',
  'expert',
]);

const VALID_JURISDICTIONS = new Set<TutorJurisdictionFilter>([
  'auto',
  'United States',
  'Global',
  'Comparative',
  'International',
]);

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Correlation Request ID + baseline HTTP security headers (iframe-safe: omits X-Frame-Options)
  app.use((req, res, next) => {
    const incomingId = req.get('x-request-id');
    const requestId =
      incomingId && /^[a-zA-Z0-9_-]{8,64}$/.test(incomingId)
        ? incomingId
        : crypto.randomUUID();
    res.setHeader('X-Request-Id', requestId);
    (req as express.Request & { requestId?: string }).requestId = requestId;

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('X-XSS-Protection', '0');
    if (IS_PROD) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    if (
      req.path.startsWith('/api/admin') ||
      req.path.startsWith('/api/tutor/admin') ||
      req.path === '/api/cms/tutor-sync' ||
      req.path === '/api/cms/verify-url'
    ) {
      res.setHeader('Cache-Control', 'no-store');
    }
    next();
  });

  // Per-IP rate limiter for protected administrative routes (60 req/min)
  const adminRateBuckets = new Map<string, number[]>();
  app.use('/api/admin', (req, res, next) => {
    const ipKey = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (adminRateBuckets.get(ipKey) ?? []).filter((t) => now - t < 60_000);
    if (recent.length >= 60) {
      res.status(429).json({
        ok: false,
        error: 'Rate limit exceeded for administrative endpoints (max 60/minute).',
      });
      return;
    }
    recent.push(now);
    adminRateBuckets.set(ipKey, recent);
    next();
  });

  // Public health endpoint (exposes configuration boolean only — never secrets)
  app.get('/api/tutor/health', (_req, res) => {
    res.json(getTutorHealth());
  });

  // Grounded AI Tutor endpoint
  app.post('/api/tutor/ask', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        reply: 'You have reached the per-minute message limit for the AI Tutor. Please pause briefly and try again.',
        providerUsed: 'unavailable',
        groundedStatus: 'provider-error',
        sources: [],
        sourceLabels: ['General Explanation'],
        followUpSuggestions: [],
        recommendedLinks: [],
        tokenEstimate: { inputChars: 0, outputChars: 0 },
        notice: 'Rate limit exceeded',
      });
      return;
    }

    const body = req.body as Partial<TutorAskRequest> | undefined;
    const rawMsg = typeof body?.message === 'string' ? body.message.trim() : '';
    if (!rawMsg || rawMsg.length > 2000) {
      res.status(400).json({
        ok: false,
        error: 'Message must be a non-empty string up to 2,000 characters.',
      });
      return;
    }

    const mode: TutorInteractionMode =
      body?.mode && VALID_MODES.has(body.mode) ? body.mode : 'explain-concept';
    const level: TutorExplanationLevel =
      body?.level && VALID_LEVELS.has(body.level) ? body.level : 'beginner';
    const jurisdiction: TutorJurisdictionFilter =
      body?.jurisdiction && VALID_JURISDICTIONS.has(body.jurisdiction) ? body.jurisdiction : 'auto';

    const history = Array.isArray(body?.history)
      ? body.history
          .filter(
            (h): h is { role: 'user' | 'assistant'; text: string } =>
              (h?.role === 'user' || h?.role === 'assistant') && typeof h?.text === 'string'
          )
          .slice(-8)
          .map((h) => ({ role: h.role, text: h.text.slice(0, 800) }))
      : [];

    const requestPayload: TutorAskRequest = {
      message: rawMsg,
      mode,
      level,
      jurisdiction,
      history,
      learnerContext:
        body?.learnerContext && typeof body.learnerContext === 'object'
          ? body.learnerContext
          : undefined,
    };

    const result = await handleTutorAsk(requestPayload);
    res.status(result.ok ? 200 : 503).json(result);
  });

  // Firebase Auth Status & Protected Admin Endpoints
  // Replaces legacy X-Academy-Staff-Role header checks strictly with server-verified Firebase ID tokens.
  const {
    getFirebaseAuthStatus,
    getStaffAllowlistSummary,
    listServerAuditLogs,
    recordServerAudit,
    requireStaffPermission,
  } = await import('./server/firebaseAuth');
  const { MASTER_DOMAINS } = await import('./src/data/taxonomy');
  const { LEARNING_ENGINE_LESSONS } = await import('./src/data/lessons');
  const { GLOSSARY_RECORDS } = await import('./src/data/glossary');
  const { TRAINING_SIMULATIONS } = await import('./src/data/trainingLab');
  const { INITIAL_ASSESSMENTS, INITIAL_QUESTIONS } = await import('./src/data/assessments');
  const { buildInitialSourceRegistry } = await import('./src/utils/cmsWorkflow');

  // Unified sanitized readiness endpoint (public; exposes zero secrets or emails)
  app.get('/api/health', (_req, res) => {
    const authStatus = getFirebaseAuthStatus();
    const tutorHealth = getTutorHealth();
    res.json({
      ok: true,
      timestamp: new Date().toISOString(),
      environment: IS_PROD ? 'production' : 'development',
      uptimeSeconds: Math.round(process.uptime()),
      services: {
        backend: 'ok',
        firebaseAuthConfigured: authStatus.configured,
        adminSdkFirestoreWritesAvailable: authStatus.adminSdkFirestoreWritesAvailable,
        cmsGovernance: getCmsGovernanceStatus(),
        tutor: tutorHealth,
      },
      baseline: {
        domains: MASTER_DOMAINS.length,
        lessonsTotal: LEARNING_ENGINE_LESSONS.length,
        lessonsPublished: LEARNING_ENGINE_LESSONS.filter((l) => l.governance.contentStatus === 'published').length,
        glossary: GLOSSARY_RECORDS.length,
        simulations: TRAINING_SIMULATIONS.length,
        assessments: INITIAL_ASSESSMENTS.length,
        questions: INITIAL_QUESTIONS.length,
      },
    });
  });

  app.get('/api/admin/me', requireStaffPermission(), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    res.json({
      ok: true,
      staff: req.staff,
    });
  });

  app.get('/api/admin/audit-logs', requireStaffPermission('audit:read'), (req, res) => {
    const rawLimit = Number(req.query.limit ?? 50);
    const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(200, Math.floor(rawLimit))) : 50;
    res.json({
      ok: true,
      logs: listServerAuditLogs(limit),
    });
  });

  app.get('/api/admin/backup', requireStaffPermission('backup:manage'), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    const exportedAt = new Date().toISOString();
    const sources = buildInitialSourceRegistry();
    recordServerAudit({
      action: 'backup.export',
      resource: '/api/admin/backup',
      outcome: 'success',
      httpStatus: 200,
      actorUid: req.staff?.uid ?? null,
      actorEmail: req.staff?.email ?? null,
      actorRole: req.staff?.role ?? null,
      summary: 'Exported non-destructive academy metadata & governance backup snapshot.',
    });
    res.json({
      ok: true,
      schemaVersion: '1.0.0',
      exportedAt,
      exportedBy: req.staff?.email ?? 'staff',
      counts: {
        domains: MASTER_DOMAINS.length,
        lessons: LEARNING_ENGINE_LESSONS.length,
        glossary: GLOSSARY_RECORDS.length,
        simulations: TRAINING_SIMULATIONS.length,
        assessments: INITIAL_ASSESSMENTS.length,
        questions: INITIAL_QUESTIONS.length,
        sources: sources.length,
      },
      data: {
        domains: MASTER_DOMAINS.map((d) => ({ id: d.id, slug: d.slug, title: d.title, jurisdiction: d.jurisdiction })),
        lessons: LEARNING_ENGINE_LESSONS.map((l) => ({
          lessonId: l.lessonId,
          slug: l.slug,
          title: l.title,
          domainId: l.taxonomy.domainId,
          status: l.governance.contentStatus,
        })),
        sources: sources.map((s) => ({
          id: s.id,
          organization: s.organization,
          title: s.title,
          officialUrl: s.officialUrl,
          verificationStatus: s.verificationStatus,
          jurisdiction: s.jurisdiction,
        })),
        assessments: INITIAL_ASSESSMENTS.map((a) => ({
          id: a.id,
          slug: a.slug,
          title: a.title,
          reviewStatus: a.reviewStatus,
          totalMarks: a.totalMarks,
          questionCount: a.selectionRules.questionIds.length,
        })),
        tutorHealth: getTutorHealth(),
        cmsGovernance: getCmsGovernanceStatus(),
      },
    });
  });

  app.post('/api/admin/backup/validate', requireStaffPermission('backup:manage'), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    const payload = req.body;
    if (!payload || typeof payload !== 'object' || !payload.data || typeof payload.data !== 'object') {
      res.status(400).json({ ok: false, valid: false, errors: ['Backup payload must be an object containing a "data" field.'] });
      return;
    }
    const errors: string[] = [];
    const duplicates: string[] = [];
    const checkDupes = (arr: unknown, key: string, label: string) => {
      if (arr === undefined) return;
      if (!Array.isArray(arr)) {
        errors.push(`${label} must be an array.`);
        return;
      }
      const seen = new Set<string>();
      for (const item of arr) {
        if (!item || typeof item !== 'object') {
          errors.push(`${label} contains a non-object entry.`);
          continue;
        }
        const id = String((item as Record<string, unknown>)[key] ?? '').trim();
        if (!id) errors.push(`${label} entry missing "${key}".`);
        else if (seen.has(id)) duplicates.push(`${label}:${id}`);
        else seen.add(id);
      }
    };
    const data = payload.data as Record<string, unknown>;
    checkDupes(data.domains, 'id', 'domains');
    checkDupes(data.lessons, 'lessonId', 'lessons');
    checkDupes(data.sources, 'id', 'sources');
    checkDupes(data.assessments, 'id', 'assessments');
    const valid = errors.length === 0 && duplicates.length === 0;
    recordServerAudit({
      action: 'backup.validate',
      resource: '/api/admin/backup/validate',
      outcome: valid ? 'success' : 'error',
      httpStatus: valid ? 200 : 400,
      actorUid: req.staff?.uid ?? null,
      actorEmail: req.staff?.email ?? null,
      actorRole: req.staff?.role ?? null,
      summary: `Validated backup payload (errors=${errors.length}, duplicates=${duplicates.length}); no records overwritten.`,
    });
    res.status(valid ? 200 : 400).json({
      ok: valid,
      valid,
      errors,
      duplicates,
      message: valid
        ? 'Backup validated cleanly. Restore remains manual and non-destructive.'
        : 'Backup validation found structural issues or duplicate IDs.',
    });
  });

  // Admin AI configuration routes (never expose secrets; server-verified Firebase ID token required)
  app.get('/api/tutor/admin/state', requireStaffPermission('settings:manage'), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    recordServerAudit({
      action: 'tutor.admin.read',
      resource: '/api/tutor/admin/state',
      outcome: 'success',
      httpStatus: 200,
      actorUid: req.staff?.uid ?? null,
      actorEmail: req.staff?.email ?? null,
      actorRole: req.staff?.role ?? null,
      summary: 'Read AI Tutor admin configuration state.',
    });
    res.json(getTutorAdminState());
  });

  app.put('/api/tutor/admin/config', requireStaffPermission('settings:manage'), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid configuration payload.' });
      return;
    }
    const updated = updateTutorAdminConfig(body);
    recordServerAudit({
      action: 'tutor.admin.update',
      resource: '/api/tutor/admin/config',
      outcome: 'success',
      httpStatus: 200,
      actorUid: req.staff?.uid ?? null,
      actorEmail: req.staff?.email ?? null,
      actorRole: req.staff?.role ?? null,
      summary: 'Updated server-side AI Tutor runtime configuration.',
    });
    res.json({ ok: true, config: updated, health: getTutorHealth() });
  });

  app.get('/api/cms/status', (_req, res) => {
    res.json({
      ok: true,
      governance: getCmsGovernanceStatus(),
      tutorHealth: getTutorHealth(),
      firebaseAuth: getFirebaseAuthStatus(),
      authNotice: 'Protected admin endpoints require a server-verified Firebase Auth Bearer ID token.',
    });
  });

  app.post('/api/cms/tutor-sync', requireStaffPermission('ai:sync'), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, message: 'Invalid governance overlay payload.' });
      return;
    }
    const summary = applyCmsGovernanceOverlay(body);
    recordServerAudit({
      action: 'cms.tutor_sync',
      resource: '/api/cms/tutor-sync',
      outcome: 'success',
      httpStatus: 200,
      actorUid: req.staff?.uid ?? null,
      actorEmail: req.staff?.email ?? null,
      actorRole: req.staff?.role ?? null,
      summary: 'Synchronized CMS governance overlay with AI Tutor retrieval index.',
    });
    res.json({ ok: true, ...summary });
  });

  const dns = await import('node:dns/promises');
  const net = await import('node:net');

  function isBlockedIpAddress(ip: string): boolean {
    const clean = ip.toLowerCase();
    if (net.isIPv4(clean)) {
      const parts = clean.split('.').map(Number);
      if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
      const [a, b] = parts;
      if (a === 0 || a === 10 || a === 127) return true;
      if (a === 169 && b === 254) return true;
      if (a === 172 && b >= 16 && b <= 31) return true;
      if (a === 192 && b === 168) return true;
      if (a === 100 && b >= 64 && b <= 127) return true;
      if (a >= 224) return true;
      return false;
    }
    if (net.isIPv6(clean)) {
      if (clean === '::1' || clean === '::') return true;
      if (clean.startsWith('fe80:') || clean.startsWith('fc') || clean.startsWith('fd')) return true;
      const mapped = clean.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
      if (mapped) return isBlockedIpAddress(mapped[1]);
      return false;
    }
    return true;
  }

  async function validatePublicUrlTarget(rawUrl: string): Promise<{ ok: true; url: URL } | { ok: false; reason: string }> {
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return { ok: false, reason: 'Invalid URL format.' };
    }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { ok: false, reason: 'Only public http(s) URLs can be checked.' };
    }
    if (parsed.username || parsed.password) {
      return { ok: false, reason: 'URLs containing embedded credentials are not permitted.' };
    }
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (
      host === 'localhost' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.endsWith('.localhost')
    ) {
      return { ok: false, reason: 'Local or internal network URLs cannot be verified.' };
    }
    if (net.isIP(host)) {
      if (isBlockedIpAddress(host)) {
        return { ok: false, reason: 'Private, loopback, or reserved IP addresses cannot be verified.' };
      }
      return { ok: true, url: parsed };
    }
    try {
      const resolved = await dns.lookup(host, { all: true });
      if (resolved.length === 0) {
        return { ok: false, reason: 'Hostname could not be resolved.' };
      }
      for (const addr of resolved) {
        if (isBlockedIpAddress(addr.address)) {
          return { ok: false, reason: 'Target host resolved to a restricted internal network address.' };
        }
      }
    } catch {
      return { ok: false, reason: 'DNS resolution failed for target hostname.' };
    }
    return { ok: true, url: parsed };
  }

  app.get('/api/admin/staff-config', requireStaffPermission('settings:manage'), (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    recordServerAudit({
      action: 'staff.config.read',
      resource: '/api/admin/staff-config',
      outcome: 'success',
      httpStatus: 200,
      actorUid: req.staff?.uid ?? null,
      actorEmail: req.staff?.email ?? null,
      actorRole: req.staff?.role ?? null,
      summary: 'Viewed staff allowlist schema and aggregate configuration summary.',
    });
    res.json({
      ok: true,
      allowlist: getStaffAllowlistSummary(),
      firebaseAuth: getFirebaseAuthStatus(),
    });
  });

  app.get('/api/admin/security-status', requireStaffPermission('audit:read'), (_req, res) => {
    res.json({
      ok: true,
      checkedAt: new Date().toISOString(),
      controls: {
        legacyHeaderAuthDisabled: true,
        firebaseIdTokenVerification: true,
        emailVerifiedRequired: true,
        clientSuppliedRoleIgnored: true,
        ssrfGuardActive: true,
        redirectHopValidation: true,
        jsonBodyLimit: '64kb',
        tutorRateLimitEnabled: true,
        adminSdkFirestoreWritesAvailable: false,
      },
      allowlistConfigured: Boolean(process.env.STAFF_ROLE_ALLOWLIST_JSON?.trim()),
      starterTierNote: 'Server-side Admin SDK Firestore writes and Auth user-management operations are unavailable on Starter Tier; client SDK + deployed Firestore rules enforce persistence and permissions.',
    });
  });

  const urlVerifyBuckets = new Map<string, number[]>();
  function checkUrlVerifyRate(key: string): boolean {
    const now = Date.now();
    const recent = (urlVerifyBuckets.get(key) ?? []).filter((t) => now - t < 60_000);
    if (recent.length >= 20) return false;
    recent.push(now);
    urlVerifyBuckets.set(key, recent);
    return true;
  }

  app.post('/api/cms/verify-url', requireStaffPermission('source:verify'), async (req: import('./server/firebaseAuth').AuthenticatedRequest, res) => {
    const rateKey = req.staff?.uid ?? req.ip ?? 'unknown';
    if (!checkUrlVerifyRate(rateKey)) {
      res.status(429).json({
        ok: false,
        reachable: false,
        message: 'Rate limit exceeded for live URL verification checks (max 20/minute).',
      });
      return;
    }

    const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    const initialCheck = await validatePublicUrlTarget(rawUrl);
    if (!initialCheck.ok) {
      recordServerAudit({
        action: 'source.verify_url.blocked',
        resource: rawUrl.slice(0, 80),
        outcome: 'denied',
        httpStatus: 400,
        actorUid: req.staff?.uid ?? null,
        actorEmail: req.staff?.email ?? null,
        actorRole: req.staff?.role ?? null,
        summary: `Blocked unsafe source URL check: ${initialCheck.reason}`,
      });
      res.status(400).json({ ok: false, reachable: false, message: initialCheck.reason });
      return;
    }

    const checkedAt = new Date().toISOString();
    let currentUrl = initialCheck.url;
    let redirectCount = 0;

    try {
      while (redirectCount <= 3) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const resp = await fetch(currentUrl.toString(), {
          method: 'HEAD',
          redirect: 'manual',
          signal: controller.signal,
          headers: { 'User-Agent': 'GlobalRCMAcademy-LinkCheck/1.0' },
        });
        clearTimeout(timeout);

        if (resp.status >= 300 && resp.status < 400) {
          const location = resp.headers.get('location');
          if (!location || redirectCount >= 3) {
            res.json({
              ok: true,
              reachable: false,
              status: resp.status,
              redirectCount,
              finalUrl: currentUrl.toString(),
              checkedAt,
              message: `Redirect limit reached or missing Location header (HTTP ${resp.status}). Flagged for human review.`,
            });
            return;
          }
          const nextAbsolute = new URL(location, currentUrl).toString();
          const hopCheck = await validatePublicUrlTarget(nextAbsolute);
          if (!hopCheck.ok) {
            recordServerAudit({
              action: 'source.verify_url.redirect_blocked',
              resource: currentUrl.hostname,
              outcome: 'denied',
              httpStatus: 400,
              actorUid: req.staff?.uid ?? null,
              actorEmail: req.staff?.email ?? null,
              actorRole: req.staff?.role ?? null,
              summary: `Blocked unsafe redirect target: ${hopCheck.reason}`,
            });
            res.status(400).json({
              ok: false,
              reachable: false,
              message: `Redirect target blocked: ${hopCheck.reason}`,
            });
            return;
          }
          currentUrl = hopCheck.url;
          redirectCount += 1;
          continue;
        }

        const reachable = resp.status >= 200 && resp.status < 400;
        const contentType = resp.headers.get('content-type') ?? undefined;
        recordServerAudit({
          action: 'source.verify_url',
          resource: currentUrl.hostname,
          outcome: reachable ? 'success' : 'error',
          httpStatus: 200,
          actorUid: req.staff?.uid ?? null,
          actorEmail: req.staff?.email ?? null,
          actorRole: req.staff?.role ?? null,
          summary: `HEAD check on ${currentUrl.hostname} returned HTTP ${resp.status} (redirects=${redirectCount}).`,
        });
        res.json({
          ok: true,
          reachable,
          status: resp.status,
          contentType,
          redirectCount,
          finalUrl: currentUrl.toString(),
          checkedAt,
          message: reachable
            ? `URL check succeeded (HTTP ${resp.status}). Technical reachability does NOT prove authority or accuracy—complete human verification.`
            : `URL returned HTTP ${resp.status}. Flagged for human review.`,
        });
        return;
      }
    } catch {
      res.json({
        ok: true,
        reachable: false,
        checkedAt,
        redirectCount,
        finalUrl: currentUrl.toString(),
        message: 'Live HEAD check failed (timeout, blocked, or unreachable). Flagged for human review.',
      });
    }
  });

  function getPublicSiteOrigin(req: express.Request): string {
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
      return envUrl.replace(/\/+$/, '');
    }
    const proto = req.protocol || 'https';
    const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
    return `${proto}://${host}`.replace(/\/+$/, '');
  }

  function escapeXml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  app.get('/robots.txt', (req, res) => {
    const origin = getPublicSiteOrigin(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      'Disallow: /api/',
      'Disallow: /learner/',
      'Disallow: /login',
      'Disallow: /get-started',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n');
    res.type('text/plain').send(body);
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = getPublicSiteOrigin(req);
    const urls = new Set<string>([
      '/',
      '/explore',
      '/learning-paths',
      '/curriculum',
      '/knowledge',
      '/taxonomy',
      '/lessons',
      '/glossary',
      '/library',
      '/practice',
      '/training-lab',
      '/assessments',
      '/certificates/verify',
      '/careers',
      '/about',
      '/contact',
      '/help',
      '/faq',
      '/sitemap',
      '/legal/privacy',
      '/legal/terms',
      '/legal/disclaimer',
      '/legal/accessibility',
    ]);

    for (const d of MASTER_DOMAINS) {
      urls.add(`/taxonomy/${encodeURIComponent(d.slug)}`);
    }
    // Strictly include published lessons only — never draft or in-review lessons
    for (const l of LEARNING_ENGINE_LESSONS) {
      if (l.governance.contentStatus === 'published') {
        urls.add(`/lessons/${encodeURIComponent(l.slug)}`);
      }
    }
    for (const g of GLOSSARY_RECORDS) {
      urls.add(`/glossary/${encodeURIComponent(g.slug)}`);
    }
    for (const s of TRAINING_SIMULATIONS) {
      urls.add(`/training-lab/${encodeURIComponent(s.slug)}`);
    }
    for (const a of INITIAL_ASSESSMENTS) {
      if (a.status === 'published') {
        urls.add(`/assessments/${encodeURIComponent(a.slug)}`);
      }
    }

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...Array.from(urls).map((u) => `  <url><loc>${escapeXml(`${origin}${u}`)}</loc></url>`),
      '</urlset>',
      '',
    ].join('\n');

    res.type('application/xml').send(xml);
  });

  // Mount Vite middleware in dev or serve static dist in production
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/^(?!\/api\/).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // Global sanitized error handler (never leaks stack traces or secrets)
  app.use((err: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const requestId = (req as express.Request & { requestId?: string }).requestId ?? null;
    const status =
      typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status?: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500;
    const safeStatus = status >= 400 && status < 600 ? status : 500;
    const message =
      safeStatus === 413
        ? 'Request payload exceeds the 64kb limit.'
        : safeStatus === 400
          ? 'Invalid JSON request body.'
          : 'An unexpected server error occurred.';
    if (!res.headersSent) {
      res.status(safeStatus).json({ ok: false, error: message, requestId });
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Global RCM Academy server listening on http://localhost:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
