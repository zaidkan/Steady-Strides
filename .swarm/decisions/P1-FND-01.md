DECISION NEEDED: Which Netlify project should build Deploy Previews for pull requests into `swarm/p1`?

Context: P1-FND-01 requires a Netlify Deploy Preview. GitHub Actions passed on PR #2, and GitHub shows no Netlify check or deployment. The preview URL at the configured default hostname returns HTTP 404. Design §7 (DN-23) assigns preview hosting to the Dispatcher’s Netlify account.

Options: A) Use the existing linked Netlify project and enable branch deploys for `swarm/p1` if needed. B) Link the repository to the Dispatcher’s chosen Netlify project and enable branch deploys for `swarm/p1` there. Recommended: A if there is already a linked project, so previews stay with the existing site.

Blocking: yes for the Deploy Preview acceptance check. The scaffold and GitHub Actions are verified.

[Netlify Deploy Preview requirements](https://docs.netlify.com/deploy/deploy-types/deploy-previews/#deploy-previews-from-pull--merge-requests)
