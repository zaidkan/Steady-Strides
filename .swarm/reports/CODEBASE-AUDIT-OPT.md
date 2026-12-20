# Codebase audit and optimization

Baseline `origin/main` at `6f2d76c`. The audit covered source components, pages, browser scripts, CSS, verification scripts, and their tests.

- Form pages use one same-origin enhancement file. Each form serializes only the required messages it can show. The live renderer, browser enhancement, and gallery fixture share the payload type.
- Thanks and 404 share their end layout. The Approach, Events, News, and Privacy pages share UTC date formatters. External links and newsletter adapters share URL parsing, and the route registry shares flag evaluation across links and navigation.
- The device detector reuses one listener across its existing events. The cleanup removed an unmatched Home CSS selector, unused public type exports, and a flag-check regex helper that duplicated the Node 24 built-in.
- The form success wrapper, responsive image semantics, and critical inline layout and font CSS still serve layout, accessibility, or loading behavior.

| Built output | Baseline | Audit |
| --- | ---: | ---: |
| Form JavaScript files requested | 2 | 1 |
| Form JavaScript, raw | 4,612 B | 2,632 B |
| Form JavaScript, gzip | 2,287 B | 1,295 B |
| External CSS, raw | 11,349 B | 11,349 B |

Across nine HTML files, output fell by 1,829 bytes raw and 300 bytes gzipped. Comparison of normalized DOM, rendered copy, SEO metadata, JSON-LD, routes, sitemap, robots, and effective form validation data matched the baseline.

## Verification

Build, Astro check, lint, `npm test -- --run` (43 tests), dist, flags, links (17 links), and Pa11y/axe (zero errors on nine URLs) passed with required checks enabled. The gallery built and its five Form states were exercised in Chrome. The local Netlify-style mock covered all four enhanced and native form paths, error focus and recovery, success, Thanks, and 404 under the repository CSP. Browser emulation covered iPhone, iPad desktop mode, Android, desktop resize, and device-class breakpoints. Isolated production builds exercised both external newsletter providers, all four future routes, donations, and the IRS flag. The live providers received no test submissions.

The PR's branch name is prescribed by the assignment. `npm run verify:ownership -- --base origin/main` exits 1 with `Cannot identify a task from branch audit/codebase-optimize.` The existing ownership gate is intact and the dispatcher has been notified.
