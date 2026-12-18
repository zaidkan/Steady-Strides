# P1-FND-02 verification

Base `origin/swarm/p1` at `1f50056`. Node 24.24.0 and npm 11.11.0 on Windows.

| Command or check | Result |
| --- | --- |
| `npm ci` | Exit 0. Added 730 packages. npm reported 10 moderate advisories. |
| `npm run build && npm run check && npm run lint && npm test` | Exit 1 at build. Astro could not load `../content/flags` from `src/lib/launch.ts`. |
| `SS_GALLERY=1 npm run build && ls dist/dev/components` | Exit 1 at build with the same missing import. No gallery output was verified. |
| `npm run build && test ! -d dist/dev` | Exit 1 at build with the same missing import. No default-build output was verified. |
| `npm run check` | Exit 1. Astro could not load the configuration. |
| `npm run lint` | Exit 0. There was no built HTML to validate. |
| `npm test` | Exit 1 during Vitest startup because Astro could not load the configuration. |
| `npm run verify:ownership -- --base origin/swarm/p1` | Exit 0. P1-FND-02 owns all 16 changed paths. |
| `tsc --noEmit` | Only unresolved imports of the pending `flags`, `site`, and `types` modules. |
| Astro compiler | `BaseLayout.astro` and `Gallery.astro` compiled with zero diagnostics in isolation. |
| Route and donation assertions | Verified the exact disabled Events error, the default Donate target, nav and sitemap filtering, and the enabled Events and Donate cases using in-memory flag changes. |
| Launch assertions | With in-memory content fixtures, checked strict reporting, missing owner content, unknown flag and missing EIN errors, and the production gallery override. |
| Design tokens | All 53 lines match design §1.1, including comments, after normalizing Windows line endings. |

The rendered skip link, robots metadata, font preload, and fixture gallery still need the real FND-03 and FND-04 files. The [Wave 0b decision](../decisions/P1-FND-02.md) records the dependency order that blocks that verification.
