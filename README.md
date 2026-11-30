# Inha-United@Home Website

Official website for **Inha-United@Home**, the RoboCup@Home team formed by four robotics laboratories (SPARO Lab, RCV Lab, ARTEMIS Lab, RILS Lab) at Inha University.

Live URL: https://inha-united.github.io/Home2026/

## Development & Build

Requires Node.js 24+.

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check (tsc -b) and build production bundle to dist/
npm run preview  # Preview production build locally
```

## Updating Content (`src/data/`)

All structured content lives under `src/data/`:

- `src/data/site.ts` — Team metadata, tagline, contact email/address, TDP path, social links, YouTube video ID, navigation items, and `lastUpdated`.
- `src/data/labs.ts` — Participating laboratories (`LABS`, `LAB_ORDER`), websites, logos, PIs, and `focus` fields.
- `src/data/people.ts` — Principal investigators and team members (`PEOPLE`, `PI_ORDER`, `MEMBER_ORDER`), and `TEAM_ROLES` (`leader`, `contact`).
- `src/data/publications.ts` — Publication entries (`PUBLICATIONS`) with optional `url` and `pdfUrl`.
- `src/data/results.ts` — RoboCup competition records (`TEAM_RESULTS`) and prior member-lab awards (`MEMBER_LAB_AWARDS`).
- `src/data/repos.ts` & `src/data/repos.snapshot.json` — Public repository catalog (`REPO_CATALOG`), featured 6 repositories (`FEATURED_REPO_NAMES`), and snapshot fallback (updated live once per page load via `src/hooks/useLiveRepos.ts`).
- `src/data/todo.ts` — Dynamically computes remaining `null`/missing items via `collectTodos()`.

Static assets (team photos, lab logos, `Inha_United_Team_Description_Paper.pdf`) live in `public/` and are resolved via `assetUrl()` in `src/lib/asset.ts` using `import.meta.env.BASE_URL` (`/Home2026/`).

## Checking Remaining TODOs

Run `npm run dev` and click the **TODO (N)** badge in the bottom-right corner of the page. The list is computed directly from `collectTodos()` in `src/data/todo.ts` and is automatically stripped from production builds (`import.meta.env.DEV`).

## Deployment (GitHub Pages)

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` with Node 24 and deploys via `actions/deploy-pages`.

> **Repository setting required:** Before the first workflow deployment, open GitHub repository **Settings → Pages → Build and deployment → Source** and switch it from *"Deploy from a branch"* to **"GitHub Actions"**.
