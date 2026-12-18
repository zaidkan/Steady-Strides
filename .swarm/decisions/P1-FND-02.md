DECISION NEEDED: Should Wave 0b keep separate task PRs and run the integrated build and gallery checks on their combined changes in P1-FND-05?

Context: P1-FND-02 imports the components, types, and fixtures from P1-FND-03 and the site content and launch flags from P1-FND-04. P1-FND-03 requires P1-FND-02’s BaseLayout, routes, and gallery for its own verification, and its stubs also use P1-FND-04 content. The P1-FND-02 task block orders both tasks before P1-FND-02. At `1f50056`, `origin/swarm/p1` contains only P1-FND-01. P1-FND-04 has also flagged the conflict over nullable source fields in its task and the shared `Source` contract.

Options: A) Review the three ownership-scoped PRs and verify their combined tree in P1-FND-05. B) Approve a separate prerequisite stage with the shared contracts on `swarm/p1` before the three PRs run their individual checks. Recommended: A because it preserves task ownership and uses the existing Wave 0b integration step.

Blocking: yes for the end-to-end build, gallery, layout acceptance, and publication after verification. The route, Donate, and token checks run independently.
