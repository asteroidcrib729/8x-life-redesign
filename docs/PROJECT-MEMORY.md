# Project Memory & Agent Guidance: `8x.life` Redesign

> **Purpose:** Unified repository reference combining Next.js agent framework notices with the living project log for design decisions, architecture, deployments, and CI milestones.

---

## Agent & Framework Rules (`Next.js 16`)

This repository runs Next.js `16.5.3`, where APIs, conventions (`Cache Components`, `proxy.ts`, `connection()`), and file structure differ from older Next.js versions. Always check the installed guides under `node_modules/next/dist/docs/` before modifying framework-level routing or caching primitives, and heed deprecation notices.

_(Originally tracked via `next dev`'s `AGENTS.md` helper at `node_modules/next/dist/server/lib/generate-agent-files.js`; unified here so the repository root stays clean.)_

---

## 1. Assignment Overview & Constraints

- **Role:** Product Designer application at **8x**.
- **Prompt:** Redesign `https://8x.life/` in the style of `https://e2.vc/` (`8x.life` is the life-at-8x site; `e2.vc` is the reference, not the target).
- **Time Window:** 12 hours (started `Mon 16 Nov, 21:00`, due `Tue 17 Nov, 09:00` Asia/Karachi; clock tracked, not enforced).
- **Core Job of `8x.life`:** Make the right people want to work at 8x, and give the wrong people a reason to self-select out.
- **Judging Criteria:**
  1. **Analysis:** Found the real structural/messaging problems, not just surface cosmetics.
  2. **Judgement:** What was fixed first vs. left alone vs. deliberately left behind from `e2.vc`.
  3. **Craft:** Whether the resulting homepage is shippable (`"The homepage done properly beats every page done thinly"`).
- **Submission Requirements:**
  - Design / interactive prototype / hosted public HTTPS build (accessible without login).
  - Camera-on walkthrough video (public HTTPS link) explaining _why_ before _what_ (original teardown -> findings -> redesign rationale).
  - Written note summarizing thinking in own words.

---

## 2. Completed Work Log

### Milestone 1: Live Browser Scouting (`2026-11-16`)

- Connected Chrome DevTools (`127.0.0.1:9222`) and inspected both live websites top-to-bottom on Desktop (`1440x900`) and Mobile (`390x844`).
- **Inspected `https://8x.life/` + sister domains (`8x.careers`, `8x.social`, `8x.business`, `8x.sale`):**
  - Tech: Next.js App Router on Vercel; `Archivo` condensed (`font-stretch: 62%`, `900`), `Hanken Grotesk`, `Geist Mono`, `Newsreader` (used heavily on `8x.careers`).
  - Tokens: `#0b0b0c` ink, `#ffffff` paper, 4 vertical palettes (`Social` `#2350FF`, `LinkedIn` `#5530F5`, `Hiring` `#FFB01F`, `Sales` `#12B5D6`).
  - Critical findings: Mobile nav links hidden below `820px` with no menu; hero `"50+ countries"` clips near `844px` mobile fold; `"Earn with 8x"` & `"250k+ humans"` blur core staff vs. contributor network; 80% of scroll is client-facing product banners + dead `"NOT UNLOCKED YET"` (`8X EMAIL`, `8X GLOBAL`); `"Evidence-first hiring"` buried; zero self-selection criteria.
  - Saved full report to [01-scout-8x-life.md](./01-scout-8x-life.md).
- **Inspected `https://e2.vc/` (`/` , `/friends`, `/friends/insider-one`):**
  - Tech: Webflow, `Inter Tight` (global lowercase body), GSAP 3.15 (`ScrollTrigger`, `SplitText`, `DrawSVG`, `Draggable`, `Inertia`, `ScrambleText`), Locomotive Scroll 5.0.1, Matter.js 0.19.0, Rough.js 4.6.6.
  - Tokens: `#fcf7f0` warm paper, `#1c2121` charcoal slate, `#3451f5` royal cobalt, `#E4FC53` / `#31FE6A` / `#C294FF` card accents, `0px` sharp corners, 4-column `1px` hairline grid (`2-col` on mobile).
  - Deconstructed what the style _does_ (candor + Swiss grid rigor + light-to-dark emotional pacing + tactile craft) vs. what to _leave behind_ (VC bragging, `"group chat"` slang, Locomotive scroll-jacking, mobile ScrambleText cursor clipping at `x=0`, DVD screensaver).
  - Saved full report to [02-scout-e2-vc.md](./02-scout-e2-vc.md).

### Milestone 2: Iteration 1 Architecture & Execution Plan (`2026-11-16`)

- Designed the Iteration 1 homepage blueprint:
  1. Responsive Header + Mobile `MENU ✳` Overlay (fixes `8x.life` mobile nav defect) + clear `Core Team` vs `Platform` routing.
  2. Editorial Hero on `#fcf7f0` 4-column grid + Rough.js callout + interactive proof/human strip.
  3. Numbered `01-06` Manifesto Ledger (preserving all 6 original claims with concrete builder context).
  4. Explicit **Self-Selection Filter** (`You'll love building at 8x if...` / `Please self-select out if...`).
  5. Column-curtain transition into `#1c2121` staggered dark cards for the 4 live verticals (`Social`, `LinkedIn`, `Hiring`, `Sales` with `01 -> 05` meeting factory tags; `"Not unlocked yet"` removed).
  6. Team (`Jaka Bavdek`, `Theo Bui`) + transparent **3-step Evidence-First Hiring** section.
  7. Royal-cobalt `#2350FF` global-hub interactive footer.
- Saved plan to [03-iteration-1-redesign-implementation-plan.md](./03-iteration-1-redesign-implementation-plan.md).

### Milestone 3: Contingencies, 60fps Mobile Optimization & Content Migration (`2026-11-16`)

- Diagnosed scroll lag observed on both live sites (`8x.life` full-viewport animated gradients/video/clip-path + `e2.vc` Locomotive scroll-jacking, SplitText spans, continuous Matter.js canvas).
- Locked strict performance rules: **100% native scroll** (no scroll-jacking), strictly GPU-composited `transform`/`opacity` animations, `IntersectionObserver` viewport pausing, native horizontal touch-scroll (`scroll-snap-type`) on mobile instead of JS drag physics, and pre-computed static SVG highlights on mobile.
- Audited and classified every `8x.life` element into **Keep As-Is**, **Update / Reframe**, or **Phase Out**.
- Saved full contingency & migration spec to [04-contingencies-performance-and-content-migration.md](./04-contingencies-performance-and-content-migration.md).

---

## 3. Documentation Artifacts (`docs/`)

- [PROJECT-MEMORY.md](./PROJECT-MEMORY.md) _(this file)_
- [01-scout-8x-life.md](./01-scout-8x-life.md)
- [02-scout-e2-vc.md](./02-scout-e2-vc.md)
- [03-iteration-1-redesign-implementation-plan.md](./03-iteration-1-redesign-implementation-plan.md)
- [04-contingencies-performance-and-content-migration.md](./04-contingencies-performance-and-content-migration.md)
- [05-demonstration-walkthrough-guide.md](./05-demonstration-walkthrough-guide.md) & [05-demonstration-walkthrough-guide.html](./05-demonstration-walkthrough-guide.html)

---

## 4. Milestone 4: Full-Stack Scaffold, Local Preview DB & Iteration 1 Build (`2026-11-16`)

- **Stack:** Next.js `16.4.6` (`cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`) + Tailwind CSS v4 (`@tailwindcss/turbopack`) + TypeScript + `roughjs` + `pg` + `@prisma/adapter-pg` + `@vercel/functions` + Prisma `7.10.1` (`prisma7.config.ts`).
- **Database Schema (`prisma/schema.prisma`):**
  - `Vertical` (4 live verticals: `social`, `linkedin`, `hiring`, `sales` with builder challenges and `01 -> 05` funnel steps).
  - `CoreRole` (core-team vs. platform openings with department filtering and proof prompts).
  - `CandidateSignal` (powers live PostgreSQL-backed evidence-first work signal submission and feed).
- **Local Preview Database (`eightx-preview`):** Running locally via `npx prisma dev --name eightx-preview`, schema pushed and seeded via `prisma/seed.ts`.
- **API & Data Layer:** `src/lib/data.ts` (`use cache` + `cacheLife`/`cacheTag`), `/api/health`, `/api/signals` (`GET`/`POST` with `revalidateTag("signals", "max")`).
- **Iteration 1 UI (`src/app/page.tsx` & `src/components/`):** `SiteHeader` (mobile/desktop overlay menu), `RoughHighlight`, `HumanProofStrip` (desktop pointer-drag + mobile native touch `scroll-snap`), `FitAndSignalSection`, `ColumnCurtain`, `RolesExplorer`, `EditorialFooter` (`#2350FF` <-> `#E4FC53` polarity toggle + live global clocks).
- **Vercel Project:** Created `8x-life-redesign` (`prj_C73OncuyTiD3Crnmm1WDhodSrlSX`) under team `farazhussain-5000s-projects` with `ssoProtection` disabled (`enabled: false`) so public links open without login.
- **QA & Verification (`2026-11-16`):**
  - Chrome DevTools QA verified `http://localhost:3000` across Desktop (`1440x900`) and Mobile (`390x844`): `GET /` (`200`), `GET /api/health` (`200`, `{"ok":true,"database":"connected","counts":{"verticals":4,"roles":4,"signals":2}}`), zero JS/hydration errors, zero horizontal overflow, and all interactive controls (`MENU` overlay, Fit Check scoring, `RolesExplorer` tabs, Footer `#2350FF` <-> `#E4FC53` toggle) verified.

## 5. Milestone 5: End-to-End Polish, Production Prisma DB, Prettier/VS Code & GitHub (`2026-11-16`)

- **Production Database (`8x-life-redesign-production`):** Provisioned via Prisma MCP (`ap-southeast-1`), schema pushed and seeded (`4` verticals, `4` roles, `2` signals).
- **End-to-End Product Upgrades:** Added `src/app/icon.svg`, `src/app/opengraph-image.tsx`, `HeroPathToggle` (`Core Team` vs `250k+ Platform`), interactive expandable `VerticalShowcase` pipeline inspection, dynamic `0/3` to `3/3` fit verdict in `FitAndSignalSection`, micro-telemetry bars on `HumanProofStrip`, `metadataBase` in `layout.tsx`, and portfolio README.
- **IDE, Formatting & Env Hygiene:** Added `.vscode/settings.json`, `.vscode/extensions.json`, `.prettierrc`, `.prettierignore`, `npm run format`, `npm run format:check`, and tracked secret-free `.env.example` (`!.env.example` in `.gitignore`).
- **GitHub & Production Deployment (`2026-11-16` / `2026-11-17`):**
  - Pushed public portfolio repository: `https://github.com/asteroidcrib729/8x-life-redesign`.
  - Production live at `https://8x-life-faraz.vercel.app` (and `https://8x-life-redesign-nine.vercel.app`) with `ssoProtection` disabled (`enabled: false`).

## 6. Milestone 6: GitHub Actions CI/CD, Security Hardening & Dependabot (`2026-11-17`)

- **GitHub Security Settings:** Enabled `vulnerability-alerts` and `dependabot_security_updates` alongside `secret_scanning` and `secret_scanning_push_protection` on `asteroidcrib729/8x-life-redesign`.
- **Dependabot & CodeQL Config:** Added `.github/dependabot.yml`, `.github/codeql-config.yml`, `.github/tool-manifest.json` (SHA-256 pinned `gitleaks 8.30.1` & `actionlint 1.7.12`), and `.gitleaks.toml`.
- **Workflows Created (`.github/workflows/`):** `codeql.yml`, `secret-scanning.yml`, `dependency-security.yml`, `prettier.yml`, `workflow-validation.yml`, `quality-gate.yml`, and `public-release.yml`.

## 7. Milestone 7: Final Verification, Consolidated Walkthrough MP4 & Demonstration Guide (`2026-11-17`)

- **Consolidated Walkthrough Video:** Compiled a single H.264 MP4 recording (`1920x1080`, `30fps`, `yuv420p`, `141.6s`) strictly covering the live redesigned `https://8x-life-faraz.vercel.app` site across desktop interactions and mobile responsive drawer/scroll.
- **Recruiter Demonstration Guide:** Authored [05-demonstration-walkthrough-guide.md](./05-demonstration-walkthrough-guide.md) mapping timestamped chapters (`00:00 - 00:15` through `01:58 - 02:21`) with concise What / Why / How talking points for technical and non-technical recruiters.

## 8. Milestone 8: Audit Remediation, CI Fixes, Dependency Upgrades & Structural Cleanup (`2026-12-17`)

- **CI & Production Reliability Fixes:**
  - Hardened `src/lib/prisma.ts` (`connectionTimeoutMillis: 10000`, normalized non-local `sslmode=verify-full` to silence `pg-connection-string` SSL warnings), `src/app/api/health/route.ts` (cold wake-up retry), and `scripts/verify-public-site.mjs` (bounded retry for transient `5xx`/timeouts) after diagnosing `Public Release Verification` run `50036215900` and `Dependency Security` run `49676792065`.
  - Resolved all 5 open Dependabot PRs (`#7`, `#9`, `#10`, `#11`, `#12`) and brought `npm audit --package-lock-only --audit-level=moderate` to `0 vulnerabilities` via targeted overrides (`cross-spawn@^7.1.2`, `effect@^3.22.6`, `@typescript-eslint/typescript-estree -> minimatch@^11.0.15`).
  - Upgraded packages to latest compatible stable releases (`next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, `tailwindcss@4.3.5`, `@tailwindcss/turbopack@4.3.5`, `@vercel/functions@^4.0.3`, `eslint-config-next@16.5.3`, `typescript@^6.0.3`, `prettier@^3.10.3`, `tsx@^4.23.16`, `@types/node@^24.19.5`, `@types/react@^19.3.4`) and updated GitHub Actions SHA pins (`setup-node@v7.2.0`, `dependency-review-action@v5.0.1`, `codeql-action@v4`).
- **Audit & Repo Structure Unification:**
  - Added root `LICENSE` (MIT), `.gitattributes` (`eol=lf` + binary rules), and README CI badges & live screenshots (`docs/images/`).
  - Renamed default branch `master` -> `main` across GitHub, Vercel production (`dpl_HgxYqtsAy3D8JqtggqKVmD3Xk1Ne` + verified domain `8x-life-faraz.vercel.app`), workflows, and `.github/dependabot.yml`.
  - Consolidated `.claude` & `.windsurf` junctions into `.agents/`, relocated `skills-lock.json` & `tsconfig.tsbuildinfo` (`tsBuildInfoFile` in `tsconfig.json`) under `.local/`, merged `development-plans/` + `docs/` and unified `AGENTS.md` + `MEMORY.md` into `docs/PROJECT-MEMORY.md`, and tracked `docs/05-demonstration-walkthrough-guide.html`.
