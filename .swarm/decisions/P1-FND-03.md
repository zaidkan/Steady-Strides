DECISION NEEDED: Should the Integrator stage the shared dependencies on `swarm/p1` before P1-FND-03, or move the integrated build and gallery checks to P1-FND-05?

Context: P1-FND-03 in `.kiro/specs/steady-strides-site/tasks.md` requires all nine pages to use `BaseLayout`, Header to render `navRoutes`, Footer to render the shared disclaimer, and the dev gallery to show 27 fixtures. At `origin/swarm/p1` (`1f50056`), `src/config/routes.ts` exports types and a sitemap filter, and `src/integrations/feature-routes.ts` is a no-op. `src/layouts/BaseLayout.astro`, `src/dev/Gallery.astro`, `src/content/site.ts`, and `src/content/forms.ts` are absent. The task assigns those dependencies to P1-FND-02 and P1-FND-04 and schedules P1-FND-03 ahead of both. Design §6.7 allows the three tasks to merge in any order but does not provide a way for their individually required checks to pass with the missing imports.

Options: A) Have the Integrator stage the dependencies and confirm the baseline for P1-FND-03. B) Have the Integrator revise the Wave 0b verification and merge plan so P1-FND-05 runs the integrated build and gallery checks against the combined changes. Recommended: A, because it preserves the current P1-FND-03 acceptance criteria and file ownership.

Resolved. The dispatcher approved option B. P1-FND-05 runs V-CORE and the gallery checks after P1-FND-02, P1-FND-03, and P1-FND-04 merge. P1-FND-03 runs ownership and isolated checks.

The dispatcher also approved nullable `Source.title`, `Source.url`, and `Source.accessed` for the unverified placeholders in P1-FND-04.
