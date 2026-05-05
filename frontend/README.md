# Kanban frontend

Next.js client app: single board, five columns, drag-and-drop cards.

## Commands

```bash
npm install
npm run dev
npm run build
npm run test:run
npm run test:coverage
npm run e2e
```

First time E2E: `npx playwright install chromium`

## Deploy to Vercel (GitHub)

Two options:

1. **Vercel Git integration (simplest)**  
   In [Vercel](https://vercel.com): Add New Project → Import your GitHub repo → set **Root Directory** to `frontend` → Deploy. Every push to the connected branch deploys automatically.

2. **GitHub Actions** (uses [`.github/workflows/deploy-vercel.yml`](../.github/workflows/deploy-vercel.yml) at the repo root)  
   Add repository secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` (from the Vercel project **Settings → General**). Pushes to `main` run `vercel pull` → `vercel build` → `vercel deploy --prebuilt --prod`.  
   If you already use Vercel’s “Connect Git” deploys, skip this workflow or turn it off so you do not deploy twice.

Local deploy with the same credentials:

```bash
chmod +x scripts/deploy-vercel.sh
export VERCEL_TOKEN="..." VERCEL_ORG_ID="..." VERCEL_PROJECT_ID="..."
./scripts/deploy-vercel.sh
```

(Run from the repository root; script lives at `scripts/deploy-vercel.sh`.)

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, Zustand, @dnd-kit, Vitest, Playwright.
