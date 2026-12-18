---
inclusion: always
---

# Tech

## Stack (settled)
| Concern | Choice | Notes |
|---|---|---|
| Framework | Astro 7.x, `output: 'static'` | Pin the exact version in `package.json`. Node ≥ 22.23 (see `.nvmrc`). |
| Styling | Plain CSS + custom properties | Tokens in `src/styles/tokens.css`. Component styles go in each `.astro` `<style>` block (scoped). No Tailwind, no CSS-in-JS, no Sass. |
| Fonts | Self-hosted via `@fontsource-variable/league-spartan` and `@fontsource-variable/atkinson-hyperlegible-next` | Latin subset, `font-display: swap`, preload body font only. No Google Fonts CDN. |
| Images | `astro:assets` `<Picture>` with AVIF + WebP | Wrapped by `src/components/Img.astro`. Never use a raw `<img>` for content photos. |
| Hosting | Netlify | Deploy previews for owner review. `CONTEXT` env var tells production apart from previews. |
| Forms | Netlify Forms (HTML forms, `data-netlify="true"`, honeypot) | JS adds inline validation and AJAX submit. Without JS, the form posts and redirects to `/thanks/`. |
| Email list | `integrations.email.provider` (default `'netlify'` until the owner picks Mailchimp or Buttondown) | |
| Donations | `integrations.donation` (Zeffy / Givebutter), off by `features.donations` | |
| Analytics | `integrations.analytics` (null until launch) | Cookie-free only. |
| Unit tests | Vitest | `tests/*.test.ts` |
| Checks | `astro check`, ESLint (`eslint-plugin-astro`), html-validate, pa11y-ci (axe), linkinator, Lighthouse CI | |

## Commands (declared in `package.json` by P1-FND-01; do not rename)
```
npm run dev            # local dev server
npm run build          # static build to dist/
npm run build:strict   # SS_STRICT=1: REPORT mode, fails and lists every open flag (not used for production)
npm run check          # astro check (types)
npm run lint           # eslint + html-validate on dist
npm test               # vitest run
npm run verify:dist    # scripts/check-dist.mjs: banned strings, one h1, title/meta per page
npm run verify:flags   # scripts/check-flags.mjs: disabled routes absent from dist, nav, sitemap
npm run verify:a11y    # pa11y-ci (axe) against the built site
npm run verify:links   # linkinator against the built site
npm run verify:lh      # Lighthouse CI, mobile, budgets
npm run verify:ownership -- --base origin/swarm/p1   # PR touches only files the task owns
npm run verify         # everything above except lh and ownership
```

## Engineering rules
- **Zero JS by default.** Allowed client scripts: nav menu toggle (Header), form enhancement (`src/scripts/form-enhance.ts`), `/thanks/` message picker, contact interest prefill. The path motif is CSS-only. Keep total JS ≤ 15 KB gzipped per page.
- **No new dependencies.** Only the Integrator edits `package.json` and the lockfile. Need a package? File a change request.
- **No third-party requests on page load** before Phase 3 analytics.
- **Feature flags live in `src/config/features.ts` only.** A disabled page is never generated (it is injected by `src/integrations/feature-routes.ts` only when its flag is on).
- **Launch with flags (design.md §9):** production (`CONTEXT === 'production'`) never fails on missing owner content. Empty slots and unproven statistics are hidden. Previews show a dashed `ContentSlot` per open flag. `STRICT` (`SS_STRICT=1` only) is a report mode that throws and lists every open flag. Config mistakes still fail every build: `donations` without a URL, `irsApproved` without an EIN, or an unknown flag ID.
- **External URLs** live in `src/config/integrations.ts` or `src/content/sources.ts`, never inline in pages.
- **TypeScript strict.** Every component exports a `Props` interface. Props are a frozen contract (design.md §1). Changing a Props interface requires a contract change request.
- Secrets: none in the repo. Form notification emails are configured in the Netlify UI by a human.
