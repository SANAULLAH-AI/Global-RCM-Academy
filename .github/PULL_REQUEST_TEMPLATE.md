## Summary
<!-- Briefly describe what this pull request changes and why. -->

## Checklist
- [ ] Preserves existing taxonomy IDs, lesson IDs, assessment review statuses, and `localStorage` keys
- [ ] Does not copy proprietary AMA CPT descriptors, fabricate codes/rates/deadlines, or include real patient PHI
- [ ] Leaves unverified content as `draft` or `in-review` (never auto-approved)
- [ ] `bun run lint` passes with zero errors
- [ ] `npx eslint firestore.rules` passes (if rules were touched)
- [ ] `bun run build` succeeds cleanly
- [ ] No secrets, `.env` files, or service-account credentials added
