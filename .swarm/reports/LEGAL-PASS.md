# LEGAL-PASS — Legal and compliance second pass

## Changes and approval status

- **LEG-01:** The Netlify catch-all headers rule declares `Strict-Transport-Security: max-age=31536000; includeSubDomains`. This pass verifies the configuration locally. Check the response header and HTTPS for the chosen host and its subdomains after deploy. [Netlify custom headers](https://docs.netlify.com/manage/routing/headers/), [Netlify HTTPS](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)
- **LEG-02:** Privacy discloses that the host may log IP address and browser type. Forms are for ages 13 and up. Ages 13–17 need a parent or guardian’s permission before signing up to volunteer. Children under 13 are directed to have a parent or guardian contact Steady Strides for them. This copy describes the site policy. It does not implement age verification or a parental-consent workflow. Confirm the policy, actual hosting practices and handling of youth inquiries during DN-19 review. [Netlify Privacy Policy](https://www.netlify.com/privacy/), [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- **LEG-03:** Accessibility and Terms are in the footer and production sitemap. Accessibility states the WCAG 2.1 AA target, automated and keyboard testing, fonts and a barrier-reporting path. Terms reuse the owner’s exact educational disclaimer and the Privacy age text. The policy drafts still need owner review and the human screen-reader pass in ADM-09. [WCAG 2.1](https://www.w3.org/TR/WCAG21/), [W3C accessibility statements](https://www.w3.org/WAI/planning/statements/)

## LEG-04 — Direct runtime dependency licenses

Compared the exact versions in `package.json`, the `packages` entries in `package-lock.json`, and installed package metadata in the matching dependency cache. The five packages each include a matching `LICENSE` file.

| Direct dependency | Version | SPDX license |
| --- | --- | --- |
| `astro` | 7.5.2 | MIT |
| `@astrojs/sitemap` | 3.7.8 | MIT |
| `sharp` | 0.35.6 | Apache-2.0 |
| `@fontsource-variable/atkinson-hyperlegible-next` | 5.3.1 | OFL-1.1 |
| `@fontsource-variable/league-spartan` | 5.3.1 | OFL-1.1 |

All five direct dependencies match the requested license set. None declares GPL or AGPL. OFL is a font license with its own redistribution conditions, including keeping its license and copyright notices. [OFL 1.1](https://choosealicense.com/licenses/ofl-1.1/)

The lockfile separately lists Sharp’s optional platform binaries. The `@img/sharp-libvips-*` packages at 1.3.5 declare `LGPL-3.0-or-later`. Several Windows and WASM bundles at 0.35.6 also declare LGPL alongside their other licenses. These are build dependencies for the static output. This inventory checks direct packages and reports the native exceptions. It is not a full transitive or binary redistribution review. [Sharp](https://sharp.pixelplumbing.com/), [libvips upstream license](https://www.libvips.org/)

## Verification

The existing worktree install was missing a required package, so local verification reused the lockfile-matched cache with Node 24.24.0.

Privacy scores from `scripts/readability.mjs` were 2.89 for “Server logs,” 1.61 for its paragraph, 0.00 for “Who can use our forms,” and 4.91 for its paragraph. Browser checks covered 320–1440 px, both fonts loading, footer links, both new indexable pages, policy anchors and no horizontal overflow.

The legacy ownership check in PR CI only accepts swarm task branch names. The requested `feat/legal-compliance-pass` branch does not match that rule. CI cleanup is tracked separately under CLN-01.

With `CONTEXT=production`, all requested commands passed. Build and `verify:dist` covered 11 pages. `npm run check` reported no errors across 131 files. Lint passed and `npm test -- --run` passed 43 tests. Optional page flags stayed off. Pa11y/axe passed 11 of 11 URLs and Linkinator scanned 19 links. The normal readability test still reports warnings on named UI and draft strings, including the accessibility terminology.
