# AGENTS.md

## What this repo is
Vue 3 + TypeScript marketing site (a home page, plus a few static pages where needed) for **DOME** (github.com/Dome-Works/DOME), a self-hosted Docker manager. Live at https://dome-works.nl via GitHub Pages. No router, no state library, no CSS framework.

Read `DESIGN.md` (concept, copy, Content facts, Asset map) and `DESIGN_SYSTEM.md` (tokens, components) before any work.

## Commands
```
npm install
npm run dev
npm run build
npm run preview
```

## File structure
- `src/styles/tokens.css`: all design tokens. `src/styles/base.css`: reset, typography, `.container` / `.eyebrow`.
- `src/site.ts`: `VERSION`, `REPO_URL`, `POSTHOG_KEY` (public token, hardcoded on purpose).
- `src/analytics.ts`: cookieless PostHog init (EU) and `track()`; events are listed under "Analytics (site)" in `DESIGN.md`. Never add cookies/storage or `identify`.
- `src/motion.ts`: reveal, stagger and fade helpers on `motion` (vanilla API); no-op under reduced motion.
- `src/tabs.ts`: `useTabs`, the tab switching and keyboard logic shared by Tour and Install.
- `src/components/ui/{AppFrame,TerminalCard,CodeBlock}.vue`
- `src/components/sections/{SiteHeader,Hero,Problem,Tour,Features,Architecture,Install,SiteFooter}.vue`
- `src/pages.ts`: the page list (`path`, `title`, `description`, `component`); page components live in `src/pages/` (`Home.vue`).
- `src/App.vue` (header, the page in `<main>`, footer), `src/main.ts` (picks the page, hydrates), `src/entry-server.ts` (server render), `src/env.d.ts`
- `scripts/prerender.mjs`: last build step; writes each page's HTML into `dist/` at the `<!--app-html-->` marker of `index.html`.
- `public/CNAME`, `public/robots.txt`, `public/sitemap.xml` and `public/media/*` (logo `favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `og.jpg`, product shots; see the Asset map in `DESIGN.md`). Nothing else in `public/`.
- `index.html` (title, OG/Twitter tags, favicon, theme-color `#070B14`), `vite.config.ts` (`base: '/'`)
- `.github/workflows/deploy.yml`, `.github/dependabot.yml` (monthly grouped npm + Actions updates)
- Docs: `DESIGN.md`, `DESIGN_SYSTEM.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`

## Hard rules (permanent)
1. **Tokens only.** Components use `var(--…)` from `src/styles/tokens.css`; no raw hex/rgb.
2. **Real screenshots only.** Product images are real DOME captures; no mockups.
3. **Content facts only.** Copy comes from "Content facts" in `DESIGN.md`; never invent features or contradict Limits.
4. **Reduced motion required.** Every animation is off under `prefers-reduced-motion: reduce`.
5. **Assets live in `public/media/`**, referenced as `/media/…`.
6. No new dependencies beyond: vue, vite, @vitejs/plugin-vue, typescript, vue-tsc, @vue/tsconfig, @fontsource-variable/jetbrains-mono, @fontsource-variable/ibm-plex-sans, motion (MIT), posthog-js, cf (dev-only Cloudflare CLI). Keep code lean.
   Any new npm dependency (incl. transitive) must have an OSI-approved license compatible with GPL-3.0 (MIT, ISC, BSD, Apache-2.0, OFL for fonts, …). Exception: CC0 is allowed for dev-only packages that do not ship in the site. Check with the `npm query '*' --json | node -e "…"` one-liner in README ("Licenses") before adding.
7. **The user commits.** Leave changes uncommitted; never run `git add` or `git commit`. Keep each task small enough to review as one commit, and when it is done, list the changed files and suggest a short lowercase summary as the commit message (like `create install guide`).
8. **Never push**, open PRs, or touch the remote.
9. **On a permission denial, stop.** Don't retry or work around it; report the blocked command.
10. Don't modify or delete pre-existing root files outside your task's ownership.

## Bump the DOME version
Edit `VERSION` in `src/site.ts` (the one place). Rebuild.

## Cloudflare
Use the repo-local `cf` CLI (`npx cf …`, a devDependency) for Cloudflare work; there is no Wrangler config. Sign in with `npx cf auth login`. The Cloudflare Claude Code plugin is enabled in `.claude/settings.json`.

## Deploy
- Push to `main` triggers `.github/workflows/deploy.yml`: checkout → setup-node 22 + npm cache → `npm ci` → `npm run build` → configure-pages → upload-pages-artifact (`dist`) → deploy-pages.
