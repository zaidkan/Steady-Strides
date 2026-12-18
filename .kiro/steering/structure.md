---
inclusion: always
---

# Structure and swarm rules

## Directory layout (target)
```
astro.config.mjs            # Integrator-owned
netlify.toml                # Integrator-owned
package.json / lockfile     # Integrator-owned
.github/workflows/ci.yml    # Integrator-owned
src/
  config/
    features.ts             # feature flags (the ONLY place flags live)
    integrations.ts         # every off-site URL/provider behind one value
    routes.ts               # route registry → nav, footer, sitemap, flags
  content/
    helpers.ts              # owner() / ui() / pending() provenance wrappers
    site.ts                 # global copy: org, footer, SEO defaults, contact, socials
    forms.ts                # form schemas + field/validation/success/error copy
    sources.ts              # citation registry
    pages/<page>.ts         # per-page copy (home, about, approach, why, involved, contact, privacy, notfound, thanks)
    future/<page>.ts        # empty data for disabled pages
  lib/                      # env.ts, links.ts, launch.ts, citations.ts, validate.ts, seo.ts
  integrations/feature-routes.ts
  layouts/BaseLayout.astro
  components/<Name>.astro   # one component per file, PascalCase
  scripts/form-enhance.ts
  styles/                   # tokens.css, base.css, layout.css, fonts.css
  pages/                    # live routes only (index, about, approach, why-it-matters, get-involved, contact, privacy, thanks, 404, robots.txt.ts)
  future/                   # disabled pages: resources, news, events, reports (NOT in src/pages)
  assets/brand/index.ts     # exports logoFull, logoMark, logoReversed (stable names)
  assets/photos/
public/                     # favicons, og-default.png
tests/                      # vitest
scripts/                    # node verification scripts
.swarm/
  decisions/<TASK-ID>.md    # DECISION NEEDED notes (one file per task, so no conflicts)
  requests/<TASK-ID>.md     # change requests for files you don't own
  reports/<TASK-ID>.md      # audit outputs (read-only tasks write only here)
```

## File ownership (hard rule)
- Each task in `.kiro/specs/steady-strides-site/tasks.md` lists `Owns:` globs. **You may create or edit only those files**, plus `.swarm/{decisions,requests,reports}/<YOUR-TASK-ID>.md`.
- Within a phase, each file has exactly one owning task. When two tasks must touch the same file, tasks.md marks them `Linked:` and assigns both to the same agent, run in order.
- Need a change in a file you don't own? Write `.swarm/requests/<TASK-ID>.md` (`CHANGE REQUEST: <file> — <change> — <why>`), work around it if you safely can, otherwise stop.
- Never edit `tasks.md`, `design.md`, `requirements.md`, or steering files. The Integrator updates task status.
- CI runs `npm run verify:ownership`. A PR touching unowned files is rejected, not merged.

## Git and worktrees
- Integration branches: `swarm/p1`, `swarm/p2`, `swarm/p3`. Each is cut from `main` after the previous phase gate merges.
- Task branch: `p<phase>/<task-id-lowercase>`, for example `p1/p1-shl-01`.
- Worktree: `git worktree add ../ss-wt/<task-id> -b p1/<task-id> origin/swarm/p1`
- One task per branch and per PR, based on `swarm/pN`. Rebase on `swarm/pN` before you ask for a merge. Squash merge. Only the Integrator merges.
- Never push to `main`. Never force-push a shared branch.

## Naming
- Components: `PascalCase.astro`. Lib/config/content: `camelCase.ts` or `kebab-case.ts` as listed above.
- CSS classes: component-scoped; global utilities only from `layout.css` (`.container`, `.stack`, `.cluster`, `.visually-hidden`, …).
- Anchors (frozen): `#volunteer`, `#partner`, `#donate`, `#stay-connected`, `#upcoming`, `#sources`, `#main`.
- URLs use trailing slashes: `/about/`, `/get-involved/#partner`.
