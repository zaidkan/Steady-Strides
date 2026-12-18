## Resolved: Donate styling

Context: P1-SHL-01 requires exactly one visible gold Donate control at desktop widths, using `<Button variant="donate">` (design §1.4, X-NAV-1 and X-NAV-8). On `origin/swarm/p1` at `3de3214`, `src/components/Button.astro` accepts `variant` but applies no variant styling. P1-PRM-01 owns that file and the gold Donate variant. P1-SHL-01 owns only the Header and its fixture, and design §1.4 limits a caller's class prop to layout. Both tasks are marked ready after P1-FND-05, with no ordering dependency.

Options: A) Merge P1-PRM-01 first so P1-SHL-01 can verify the gold control on its own branch. B) Keep the tasks parallel and verify the gold appearance in P1 integration after both merge. Recommended: B, because the Header can still verify its disclosure behavior, Donate placement and navigation before integration.

Resolved. The dispatcher approved option B. P1-INT-01 verifies the gold styling after P1-PRM-01 merges. P1-SHL-01 keeps `Button variant="donate"` and verifies Header behavior, accessibility, and ownership.

## Resolved: Mobile script on Netlify

Context: Design §1.2 requires the menu to work with a `script-src 'self'` CSP, and P1-SHL-01 requires a component script no larger than 1 KB. [Astro 7.5.2 inlines small component scripts that have no runtime imports by default](https://raw.githubusercontent.com/withastro/astro/astro@7.5.2/packages/astro/src/core/build/plugins/plugin-scripts.ts). The current `astro.config.ts` uses that default. The enforced `script-src 'self'` directive in `netlify.toml` blocks inline JavaScript, leaving the progressive navigation links visible but preventing the disclosure toggle. Both configuration files are outside P1-SHL-01 ownership.

Options: A) Have the Integrator disable inlining for JavaScript chunks in Astro's Vite build and verify the generated script under the existing CSP. B) Have the Integrator add a build-managed CSP hash for the generated script. Recommended: A, because it preserves the current policy and applies to the other approved client scripts.

Resolved. The dispatcher chose option A. The Integrator will disable JavaScript chunk inlining in P1-INT-01 before Netlify preview verification. P1-SHL-01 verifies the component behavior locally.
