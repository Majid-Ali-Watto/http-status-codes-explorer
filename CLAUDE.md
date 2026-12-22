# CLAUDE.md

HTTP Status Codes Explorer: a Next.js 15 (Pages Router) + React 19 + TypeScript site that lists, searches and PDF-exports HTTP status codes.

## Commands

- `npm install`: install (`package-lock.json` is committed).
- `npm run dev`: Next.js dev server.
- `npm run build`: `next build` (production build), then `next-sitemap` (`postbuild`) rewrites `public/sitemap.xml` and `public/robots.txt`.
- `npm run start`: serve the production build.
- `npm run lint`: `next lint` (ESLint, `next/core-web-vitals` and `next/typescript`). Prints a deprecation notice; it passes.
- Type check (no script exists): `npx tsc --noEmit --incremental false`. Use `--incremental false` so `tsconfig.tsbuildinfo` is not rewritten.

- `npm test`: Node's built-in test runner over `tests/` (search, code finding and status code data). CI (`.github/workflows/ci.yml`) runs all checks on push.

## Layout

- `src/pages/index.tsx`: the home page. Search and category filter are a `useMemo` over the code list.
- `src/pages/status/[code].tsx`: one static page per code. `src/pages/404.tsx`: not-found page. `src/pages/compare/[slug].tsx`: two codes side by side (pairs in `src/assets/comparisons.ts`). `src/pages/debug.tsx`: finds codes in pasted errors (`src/utils/findCodes.ts`).
- `src/pages/_app.tsx`, `src/pages/_document.tsx`: app shell.
- `src/assets/codes-list.ts`: the status code data (code, title, vendor for unofficial codes, description, example, whatToDo, Claude API note, sample request/response). Write it in simple English.
- `src/assets/categories.ts`: `categoryOf`, which maps a code to its category.
- `src/assets/site.ts`: `SITE_URL`, site name and author. `src/assets/faq.ts`: home page questions.
- `src/components/`: `CodeList`, `Search`, `SegmentedControl`, `DownloadButton`, `CodeDetails`, `CodeExamples`, `Seo` (all meta tags), `Header`, `Footer`.
- `src/utils/downloadPdf.tsx`: PDF export (`jspdf`, `jspdf-autotable`). `matchesQuery.ts`: search. `usePersistedState.ts`: local state persistence.
- `next-sitemap.config.js`: sitemap settings. `public/`: static assets, including the PWA files (`manifest.webmanifest`, `sw.js`). The service worker only registers in production builds.

## Rules

- `SITE_URL` exists twice: `src/assets/site.ts` and `next-sitemap.config.js` (commented "keep in sync"). Change both together.
- Import from `src/` with the `@/` alias (`tsconfig.json` paths).
- Use the Pages Router. Pages live in `src/pages`; do not add an `app/` directory.
- `next` and `jspdf` / `jspdf-autotable` are pinned to exact versions in `package.json`. Keep them pinned when upgrading.
- Status code content is data: add or fix entries in `codes-list.ts`, not in the page components.

## Done means

- `npm test` passes.
- `npm run lint` passes with no errors.
- `npx tsc --noEmit --incremental false` passes.
- `npm run build` passes for any change to pages, config or SEO files.
- Tests do not cover the UI; verify UI changes in `npm run dev`.
