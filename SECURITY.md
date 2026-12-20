# Security Policy

## Supported Versions

| Version | Supported |
|---|---|
| `main` branch / current production deployment | Yes |
| Older commits, tags and forks | No |

This is a portfolio project maintained by one person. Fixes land on `main` only.

## Secret Management

- This is a static site with no backend. It must not contain secrets.
- Every `VITE_*` variable (demo, health and repo URLs) is bundled into the public JavaScript. Treat all of them as public; never put tokens or keys in them.
- `.env.local` is git-ignored; `.env.example` contains empty placeholders only.
- Scan for secrets with Gitleaks before pushing. If a secret is exposed, rotate it at its source first, then remove it from history.

## Security Controls in Place

- Security headers set in `vercel.json`.
- Health checks are plain unauthenticated `GET` requests with a 6 s timeout; no credentials are sent to monitored services.
- The enterprise delivery summary is generic and names no private clients.

## Reporting a Vulnerability

Please **do not open a public issue**. Report privately by either:

- GitHub: **Security → Report a vulnerability** on this repository (private vulnerability reporting), or
- Email: [vihangapalliyage@gmail.com](mailto:vihangapalliyage@gmail.com) with the subject `SECURITY: portfolio-hub`.

Include the affected page or file, reproduction steps and the impact you observed. You can expect an acknowledgement within 3 business days and a status update within 14 days (best effort). Please give a reasonable window to fix the issue before public disclosure. Issues in a linked project should be reported to that project's repository.
