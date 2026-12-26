# Contributing to Global RCM Academy

Thank you for helping improve Global RCM Academy.

## Core Principles
1. **Open-Access Education:** Public learner routes must remain accessible without compulsory login or registration.
2. **Non-Destructive Changes:** Preserve existing taxonomy domain IDs (`md-01`–`md-37`), lesson IDs, glossary terms, assessment IDs, review statuses, and browser `localStorage` keys.
3. **Coding & Licensing Integrity:** Never copy proprietary AMA CPT descriptors or fabricate official codes, reimbursement rates, payer policies, or regulatory deadlines. Use original conceptual explanations and fictional scenarios only.
4. **Zero PHI:** Never commit, paste, or upload real patient records or Protected Health Information.
5. **Honest Governance:** Leave newly authored or unverified content in `draft` or `in-review` until a qualified human reviewer approves it.

## Local Workflow
```bash
bun install
bun run dev      # Express + Vite dev server on http://localhost:3000
bun run lint     # TypeScript verification (tsc --noEmit)
bun run build    # Production Vite build
npx eslint firestore.rules
```

## Pull Requests
- Keep changes focused and well-scoped.
- Run all CI checks locally before opening a PR.
- Never commit `.env` files, private keys, or service-account credentials.
