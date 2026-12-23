import 'dotenv/config';
import express from 'express';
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
import { hasCmsPermission, type StaffRole } from './src/types/cms';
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

  // Admin AI configuration routes (never expose secrets; production requires server-verified staff auth)
  app.get('/api/tutor/admin/state', (_req, res) => {
    res.json(getTutorAdminState());
  });

  app.put('/api/tutor/admin/config', (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid configuration payload.' });
      return;
    }
    const updated = updateTutorAdminConfig(body);
    res.json({ ok: true, config: updated, health: getTutorHealth() });
  });

  // CMS Governance & AI Tutor Synchronization endpoints
  // Note: X-Academy-Staff-Role header check is a DEVELOPMENT-STAGE boundary.
  // Production deployments must replace this with server-verified session/JWT custom claims.
  const VALID_STAFF_ROLES = new Set<StaffRole>([
    'super-admin',
    'content-admin',
    'author',
    'editorial-reviewer',
    'technical-verifier',
    'publisher',
  ]);

  app.get('/api/cms/status', (_req, res) => {
    res.json({
      ok: true,
      governance: getCmsGovernanceStatus(),
      tutorHealth: getTutorHealth(),
      authNotice: 'Development-stage RBAC header validation (replace with server-verified auth in production).',
    });
  });

  app.post('/api/cms/tutor-sync', (req, res) => {
    const roleHeader = String(req.headers['x-academy-staff-role'] ?? '');
    if (!VALID_STAFF_ROLES.has(roleHeader as StaffRole) || !hasCmsPermission(roleHeader as StaffRole, 'ai:sync')) {
      res.status(403).json({
        ok: false,
        message: 'Forbidden: active staff role lacks "ai:sync" permission to update AI Tutor governance index.',
      });
      return;
    }
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, message: 'Invalid governance overlay payload.' });
      return;
    }
    const summary = applyCmsGovernanceOverlay(body);
    res.json({ ok: true, ...summary });
  });

  app.post('/api/cms/verify-url', async (req, res) => {
    const roleHeader = String(req.headers['x-academy-staff-role'] ?? '');
    if (!VALID_STAFF_ROLES.has(roleHeader as StaffRole) || !hasCmsPermission(roleHeader as StaffRole, 'source:verify')) {
      res.status(403).json({
        ok: false,
        message: 'Forbidden: active staff role lacks "source:verify" permission.',
      });
      return;
    }
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      res.status(400).json({ ok: false, reachable: false, message: 'Invalid URL format.' });
      return;
    }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      res.status(400).json({ ok: false, reachable: false, message: 'Only http(s) public URLs can be checked.' });
      return;
    }
    // Block loopback / private hostnames to reduce SSRF risk
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      res.status(400).json({ ok: false, reachable: false, message: 'Private or local network URLs cannot be verified.' });
      return;
    }

    const checkedAt = new Date().toISOString();
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const resp = await fetch(parsed.toString(), {
        method: 'HEAD',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'GlobalRCMAcademy-LinkCheck/1.0' },
      });
      clearTimeout(timeout);
      const reachable = resp.status >= 200 && resp.status < 400;
      res.json({
        ok: true,
        reachable,
        status: resp.status,
        checkedAt,
        message: reachable
          ? `Live HEAD check succeeded (HTTP ${resp.status}). Human authority verification is still required.`
          : `URL returned HTTP ${resp.status}. Flagged for human review.`,
      });
    } catch {
      res.json({
        ok: true,
        reachable: false,
        checkedAt,
        message: 'Live HEAD check failed (timeout, blocked, or unreachable). Flagged for human review.',
      });
    }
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Global RCM Academy server listening on http://localhost:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
