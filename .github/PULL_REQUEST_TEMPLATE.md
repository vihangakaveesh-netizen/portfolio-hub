## Change Request Summary

<!-- One or two sentences: what changes and who is affected. Link the ticket / issue. -->

**Ticket / Issue:** 

## Change Type

- [ ] **CR** (Change Request: project metadata, links or configuration)
- [ ] **Feature** (new capability)
- [ ] **Bugfix** (defect correction)
- [ ] **KTLO** (keep-the-lights-on: dependency bumps, maintenance, docs, CI)

**Risk:** [ ] Low  [ ] Medium  [ ] High

## Root Cause / Motivation

<!-- Bugfix: what failed, why, and how this change prevents it. CR / Feature: the reason. -->

## Impact Assessment

- [ ] Project list or metadata (`src/config/projects.ts`)
- [ ] Status monitor logic (`src/components/StatusMonitor.tsx`: timeouts, badge thresholds)
- [ ] New or changed `VITE_*` variables (documented in `.env.example`; values are public, no secrets)
- [ ] Security headers (`vercel.json`)

## Automated Validation Checklist

- [ ] **Type check + build:** `npm run build` passes (`tsc --noEmit && vite build`)
- [ ] **API validation:** every configured `VITE_*_HEALTH_URL` answers `GET /health` (or `/api/health`) with HTTP 200 and allows this site's origin via CORS
- [ ] **Security / secrets:** secret scan clean (Gitleaks); no secrets in `VITE_*` values (they are bundled into the client)
- [ ] **Status board:** in the preview deployment, each badge shows the expected state (`UP` / `COLD-STARTING` / `NOT-CONFIGURED`)
- [ ] No private client names in the enterprise delivery summary

## Evidence

<!-- Screenshot of the status board in the preview deployment. -->

## Rollback Plan

1. **Vercel:** promote the previous production deployment (Instant Rollback), or `git revert <sha>` and push.
2. **Config only:** if the change was an env var, restore the previous value in Vercel project settings and redeploy.
3. **Verify after rollback:** site loads and the status board renders all projects.

## Post-Deployment Verification

- [ ] Production site loads in light and dark themes
- [ ] All project cards link to the correct repo and demo
