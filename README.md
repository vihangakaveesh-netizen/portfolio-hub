# Portfolio Hub

**One page that shows every public project by Vihanga Kaveesh, with a live `/health` status board, so a recruiter can check what is running in under 15 seconds.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

> **Live Demo:** Deploying Soon. The projects it monitors run on free tiers, so a service may show `COLD-STARTING` for about 30 seconds while it wakes up.

## Quick Evaluation

There is no login. Open the site and:

| Step | What to look at |
|---|---|
| 1 | Toggle dark/light theme (follows system preference, saved in `localStorage`) |
| 2 | Click a skill pill (for example `DevOps` or `AI / ML`) to filter the project grid |
| 3 | Watch the status monitor badges: `UP`, `COLD-STARTING`, `OFFLINE`, `NOT-CONFIGURED` |
| 4 | Open any project's demo or GitHub link from its card |

Projects listed (from `src/config/projects.ts`): PM-Tool, WattWise, mini-job-board, fake-news-detection, cab-service-management, SmartAttentTest, news-portal-cms, business-scrapper (CLI & local Streamlit dashboard), tourism-portal (Serendib Trails).

## Architecture

```mermaid
flowchart LR
    Browser["Browser<br/>React 19 + TypeScript SPA"]
    Vercel["Vercel static hosting<br/>vercel.json security headers"]
    Config["src/config/projects.ts<br/>VITE_*_DEMO_URL / HEALTH_URL"]
    subgraph Services["Monitored services (free tiers)"]
        PM["PM-Tool /api/health"]
        WW["WattWise /health"]
        JB["mini-job-board /api/health"]
        FN["fake-news-detection /health"]
        CAB["cab-service /health"]
        SA["SmartAttend /health"]
        NP["news-portal-api /health"]
        TP["tourism-portal /api/health"]
    end
    Vercel -->|serves dist/| Browser
    Config -->|bundled at build| Browser
    Browser -->|"parallel fetch, 6s timeout"| PM
    Browser --> WW
    Browser --> JB
    Browser --> FN
    Browser --> CAB
    Browser --> SA
    Browser --> NP
    Browser --> TP
```

## Key Engineering Decisions & Trade-offs

- **No backend.** The browser pings each `/health` URL directly. This keeps hosting at $0 and removes a service to maintain, but every monitored service must allow this site's origin in its CORS config, or the badge reads `OFFLINE`.
- **Cold starts are a distinct state.** A timeout, a 502/503/504, or a 2xx slower than 4s shows `COLD-STARTING` instead of `OFFLINE`. Free Render instances sleep, and reporting them as down would be misleading.
- **All URLs come from `VITE_*` env vars.** Missing values render as `NOT-CONFIGURED` and the repo link falls back to the GitHub profile URL, so the site builds and works before any project is deployed. These values are bundled into the client, so they must never contain secrets.
- **Generic enterprise summary.** Private client work is described without client names.

## Local Quick Start

```bash
npm install
cp .env.example .env.local   # fill in demo and health URLs (optional)
npm run dev                  # http://localhost:5173
npm run build
```

## Endpoints & Observability

This site has no API of its own. It reads the health endpoints of the other projects:

| Project | Health endpoint |
|---|---|
| PM-Tool | `/api/health` |
| WattWise API / ML | `/health` |
| mini-job-board | `/api/health` |
| fake-news-detection | `/health` |
| cab-service-management | `/health` |
| SmartAttentTest | `/health` |
| news-portal-cms API | `/health` |
| tourism-portal | `/api/health` |

## Deploy & CI

- **Vercel:** framework preset Vite. Set the `VITE_*` variables in project settings. `vercel.json` sets the build command, output directory and security headers.
- **CI:** `.github/workflows/ci.yml` runs `npm ci && npm run build` on every push and pull request. Commit `package-lock.json` so `npm ci` works.
