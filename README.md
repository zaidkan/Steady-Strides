# Steady Strides

Website for **Steady Strides**, an Ohio nonprofit that brings diabetes prevention and management education directly to underserved communities.

The site is a fast, accessible, static website: plain HTML and CSS with very little JavaScript, built to work well on low-end phones and slow connections.

## Stack

| Area      | Tools                                                                                       |
| --------- | ------------------------------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build) (static output)                                                |
| Language  | TypeScript                                                                                  |
| Styling   | Component-scoped CSS on shared design tokens (`src/styles/tokens.css`)                      |
| Fonts     | League Spartan and Atkinson Hyperlegible Next, self-hosted via Fontsource                   |
| Images    | `sharp` (AVIF/WebP)                                                                         |
| Forms     | Netlify Forms (no server code)                                                              |
| Hosting   | Netlify                                                                                     |
| Quality   | Vitest, `astro check`, ESLint, html-validate, Prettier, pa11y-ci, Lighthouse CI, linkinator |

## Getting started

Requires **Node.js 24** (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
```

### Commands

| Command                | What it does                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `npm run dev`          | Start the local dev server                                                            |
| `npm run build`        | Build the site into `dist/`                                                           |
| `npm run check`        | Type-check Astro and TypeScript files                                                 |
| `npm run lint`         | ESLint, plus HTML validation of `dist/` when it exists                                |
| `npm test`             | Unit tests (content, forms, citations, readability, flags)                            |
| `npm run verify:dist`  | Check the built pages and CSS                                                         |
| `npm run verify:flags` | Check that unfinished sections stay hidden                                            |
| `npm run verify:a11y`  | Accessibility scan of every page (needs Chrome; set `CHROME_PATH` if it is not found) |
| `npm run verify:links` | Check every internal link in `dist/`                                                  |
| `npm run verify:lh`    | Lighthouse performance and accessibility budgets                                      |
| `npm run verify`       | Build, then run all of the checks above except Lighthouse                             |

### Preview and production builds

- `npm run build` makes a **preview** build: placeholders show where content (photos, contact details) is still to come, and pages are marked `noindex`.
- `CONTEXT=production npm run build` makes the **production** build: placeholders are hidden. Netlify sets `CONTEXT` automatically.
- `npm run build:strict` fails until all required launch content is filled in.
- `SITE_URL` sets the canonical URL (default `https://steady-strides.netlify.app`).

## Project structure

```text
src/
  pages/        Routes: home, about, approach, why-it-matters, get-involved,
                contact, privacy, terms, accessibility, thanks, 404
  components/   Reusable UI (header, footer, forms, sections, citations, ...)
  layouts/      Base page layout, SEO and structured data
  content/      All site copy, forms and sources, kept separate from markup
  config/       Routes and feature switches (events, news, resources, ...)
  lib/          Helpers: SEO, citations, validation, environment
  styles/       Design tokens, fonts and global CSS
  future/       Pages that ship once their feature switch is turned on
  dev/          Component gallery for local development only
public/         Favicons and social images
assets/brand/   Logo source files
scripts/        Build checks and screenshot tooling
tests/          Vitest unit tests
```

### Editing content

Page text lives in `src/content/`, not in the page markup. Copy supplied by Steady Strides is kept word for word. Some tests compare it against internal source documents that are not part of this repository; those tests are skipped automatically when the documents are not available.

## Deployment

The site is set up for Netlify through `netlify.toml`:

- Build command `npm run build`, publish directory `dist`, Node 24.
- Security headers (Content Security Policy, referrer, permissions) and long-term caching for built assets.
- Form submissions are handled by Netlify Forms.

Pull requests into `main` run the CI workflow in `.github/workflows/ci.yml`: build, type-check, lint, tests, and the dist, flags, accessibility and link checks.

## Medical disclaimer

The information on this website is for education only and is not a substitute for professional medical advice, diagnosis, or treatment.
