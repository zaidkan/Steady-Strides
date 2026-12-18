# Requirements: Steady Strides website

Format: EARS. Patterns: *Ubiquitous* ("The site shall…"), *Event* ("When…"), *State* ("While…"), *Unwanted* ("If…, then…"), *Optional* ("Where…").
Sources: `docs/owner-content-brief.md` (brief), `docs/planning.md` (plan). "Owner copy" means a string from the brief, rendered verbatim.
Each requirement ID is referenced by tasks in `tasks.md` and by acceptance criteria in `design.md` §2.

---

## X. Cross-cutting

### X-CONTENT: Content and copy
- **X-CONTENT-1** The site shall render every owner-copy string exactly as written in the brief: same words, punctuation, and capitalization.
- **X-CONTENT-2** The site shall source all page copy from `src/content/**`. Page and component files shall contain no literal user-visible copy except ARIA-only strings defined in `src/content/site.ts`.
- **X-CONTENT-3** The site shall tag every content string with provenance: `owner()` (from the brief), `ui()` (interface microcopy), or `pending()` (non-owner prose that needs owner approval).
- **X-CONTENT-4** If an `owner()` string does not appear verbatim in the brief, then `npm test` shall fail.
- **X-CONTENT-5** While any `pending()` string remains, the Phase 3 gate shall not pass.
- **X-CONTENT-6** If owner content is missing (story, team, events, EIN, phone, address, socials, email, photos), then the site shall still contain its finished slot (design.md §9). On dev/preview, the slot shows a `ContentSlot` box naming its flag. On production, the element and its heading are hidden. It shall never render bracketed placeholders, "TBD", "Coming soon" (except the two strings allowed by design.md §5 AV-16: the brief's Approach fallback and the Donate coming-soon line), or lorem ipsum.
- **X-CONTENT-7** Production builds shall never fail because owner content is missing. When `npm run build:strict` (report mode) runs with open flags, it shall fail and list every open flag ID.
- **X-CONTENT-9** Every slot and every launch-tracked value shall reference a flag ID that exists in both `src/content/flags.ts` and `docs/flags-register.md`. If any ID is in one but not the other, then `npm test` shall fail.
- **X-CONTENT-8** While the build is not production, the site shall show a dev/preview-only `PreviewNotice` listing missing owner content. It shall never appear in a production build.

### X-NAV: Navigation and layout shell
- **X-NAV-1** The site shall show the primary navigation in the owner's order: Home, About, Our Approach, Why It Matters, Get Involved, Contact, plus a gold Donate button.
- **X-NAV-2** The site shall derive nav, footer quick links, and the sitemap from the single route registry `src/config/routes.ts`.
- **X-NAV-3** When the viewport is narrower than 64em, the header shall show the logo and a menu button. The menu button shall expose `aria-expanded`, close on Escape, and return focus to the button.
- **X-NAV-4** The current page's nav link shall carry `aria-current="page"`.
- **X-NAV-5** Every page shall start with a skip link to `#main` that is the first focusable element and becomes visible on focus.
- **X-NAV-6** Every page shall render a footer with the logo (or the interim text wordmark until DN-01), the owner mission line, quick links, social links (if any exist), the contact email (if it exists), the legal line, and the health disclaimer.
- **X-NAV-7** (Phase 2) While the viewport is narrower than 48em, the site shall show a fixed bottom bar with "Get Involved" and "Donate". The bar shall not cover focused elements (WCAG 2.4.11) and shall not cover the footer's last line.
- **X-NAV-8** The site shall show exactly one gold Donate control per viewport at rest. On desktop it is the header button. Below 48em it is the bottom bar button (Phase 2), and in Phase 1 it is the mobile menu.
- **X-NAV-9** Every conversion (contact, volunteer, partner, email signup, donate) shall be reachable in 2 clicks or fewer from Home (design.md §3.1).

### X-FLAG: Feature flags
- **X-FLAG-1** The site shall read flags only from `src/config/features.ts`: `resources`, `news`, `events`, `reports`, `donations`, `irsApproved`. All default to `false`.
- **X-FLAG-2** While a page flag (`resources`, `news`, `events`, `reports`) is false, the build shall not generate that route. No link to it shall exist in any built HTML, and it shall not appear in the sitemap.
- **X-FLAG-3** While `donations` is false, every Donate control shall link to `/get-involved/#donate`. That section shall show the owner Donate copy and a "coming soon" state with the email signup.
- **X-FLAG-4** While `donations` is true, every Donate control shall link to `integrations.donation.url`. If that URL is empty, then the build shall fail.
- **X-FLAG-5** While `irsApproved` is false, no built page shall contain "501(c)(3)", "tax-deductible", or "EIN".
- **X-FLAG-6** When `irsApproved` is true, the footer legal line and the Donate section shall show the owner donation note with the EIN from `site.ts`. If the EIN is empty or doesn't match `NN-NNNNNNN`, then the build shall fail.

### X-FORM: Forms
- **X-FORM-1** The site shall provide four forms: `contact`, `volunteer`, `partner`, `newsletter`. Field names are frozen in `src/content/forms.ts`.
- **X-FORM-2** Each form shall submit without JavaScript (HTML POST to Netlify, then redirect to `/thanks/?form=<name>`).
- **X-FORM-3** Where JavaScript is available, each form shall validate on submit, move focus to an error summary, link each error to its field, and submit with AJAX. It shall show inline success in place of the form.
- **X-FORM-4** While a form is sending, the submit button shall be disabled, show "Sending…", and set `aria-busy="true"`.
- **X-FORM-5** If submission fails (network error or a non-2xx response), then the form shall keep all entered values and show the error message from `forms.ts` in a `role="alert"` region.
- **X-FORM-6** Each form shall include a Netlify honeypot field hidden from people and assistive tech. The site shall not use CAPTCHA.
- **X-FORM-7** Every field shall have a visible `<label>`. Optional fields shall say "(optional)" in the label text, and required fields shall carry `required`. Nothing relies on color or an asterisk alone. Errors shall use `aria-describedby` and `aria-invalid`.
- **X-FORM-8** No submit button shall read "Submit". Labels come from `forms.ts`.
- **X-FORM-9** Each form shall link to `/privacy/` next to its submit button.

### X-CITE: Statistics and citations
- **X-CITE-1** The site shall render statistics and comparative epidemiological claims (rates, rankings, counts, trends) only through the `Claim` component. Each claim carries at least one `sourceId` from `src/content/sources.ts`. Only an owner decision (`verifiedBy: DN-xx`) can mark a claim `verified`.
- **X-CITE-2** If a rendered claim has no source, or a source with `status !== 'verified'`, then a production build shall leave that sentence out, and a dev/preview build shall show a visible "Unsourced claim · OWNER-01" badge in place of the citation marker. `build:strict` (report) shall fail and list the claim IDs.
- **X-CITE-3** The site shall render each citation as a numbered footnote link to the Sources list on the same page. Each source entry shall link to the original URL and show the publisher, title, and year.
- **X-CITE-4** The two unverified claims from plan §3 (`ohio-mortality-rank-18pct`, `nine-of-ten-appalachia`) shall be registered with `status: 'blocked'` until the owner supplies a source or approves a replacement.

### X-SEO: Search and sharing
- **X-SEO-1** Every page shall have a unique `<title>`, a meta description of 160 characters or fewer, a canonical URL, Open Graph and Twitter tags, and exactly one `<h1>`.
- **X-SEO-2** The Home title shall be the owner site title: "Steady Strides | Diabetes Prevention & Education in Ohio".
- **X-SEO-3** The site shall emit `NGO` JSON-LD on every page (schema.org has no `NonprofitOrganization` type; see design.md §8 C-7). It shall add `nonprofitStatus: Nonprofit501c3` only while `irsApproved` is true.
- **X-SEO-4** The site shall generate `sitemap-index.xml` from enabled, indexable routes only. `/thanks/` and `/404` are excluded.
- **X-SEO-5** The site shall generate `robots.txt`. It shall disallow all crawling on non-production deploys.
- **X-SEO-6** The site shall ship a 1200×630 Open Graph image and favicons (32px PNG, 180px apple-touch). Where the owner SVG logo exists (DN-01), it shall also ship an SVG favicon and an OG image with the reversed logo on navy.

### X-A11Y: Accessibility
- **X-A11Y-1** The site shall meet WCAG 2.2 AA.
- **X-A11Y-2** The site shall never render gold text on white or mist, and never use gold as a meaningful non-text indicator on white or mist.
- **X-A11Y-3** Every interactive element shall show a visible focus indicator: 3px navy outline with 2px offset on light backgrounds, 3px gold outline on navy.
- **X-A11Y-4** Headings shall not skip levels. Each page has one `h1`.
- **X-A11Y-5** Every content image shall have meaningful alt text, and decorative images shall have `alt=""`. The `Img` component shall require an `alt` prop.
- **X-A11Y-6** When an external link opens a new tab, it shall show an external-link icon and include the visually hidden text "(opens in a new tab)".
- **X-A11Y-7** While `prefers-reduced-motion: reduce` is set, the site shall run no animation or transition longer than 0.01s.
- **X-A11Y-8** Copy we write (`ui()`/`pending()`) shall target a 6th–8th grade reading level (Flesch-Kincaid grade ≤ 8).
- **X-A11Y-9** Content shall reflow at 320 CSS px without horizontal scrolling and stay usable at 200% zoom.

### X-PERF: Performance
- **X-PERF-1** The Home hero image shall weigh 150 KB or less (AVIF/WebP at the largest mobile `srcset` candidate).
- **X-PERF-2** Each page shall transfer 1 MB or less on a mobile first load, fonts included.
- **X-PERF-3** Lighthouse mobile scores shall be ≥ 95 for Performance, Accessibility, Best Practices, and SEO on every live page.
- **X-PERF-4** Client JS shall total 15 KB gzipped or less per page. Fonts shall total 120 KB or less (woff2, latin subset).
- **X-PERF-5** The site shall make no third-party network requests on page load (analytics excepted, Phase 3).

### X-HEALTH: Health disclaimer and off-site tools
- **X-HEALTH-1** Every page footer shall show the owner health disclaimer verbatim.
- **X-HEALTH-2** Every health action (risk test link, DPP locator link) shall render through `HealthAction`, which places a short inline disclaimer next to the action.
- **X-HEALTH-3** The Approach page shall show the full owner health disclaimer in its body, in addition to the footer.
- **X-HEALTH-4** Off-site tools (risk test, DPP locator, email provider, donation platform) shall be addressed only through `src/config/integrations.ts`.

---

## HOME (`/`)
- **R-HOME-1** The page shall render the owner hero headline as the `h1` and the owner hero subheadline below it.
- **R-HOME-2** The hero shall offer a primary resident action and a secondary supporter action (labels and targets: design.md §2.1, DN-03).
- **R-HOME-3** The page shall render "Who We Are" with the owner intro text.
- **R-HOME-4** The page shall render the three owner highlights (Education, Prevention, Mobility), each with an icon, title, and one line, using `HighlightTile`.
- **R-HOME-5** The page shall render the owner call-out banner text in a `CalloutBanner`.
- **R-HOME-6** The page shall render a risk-check block that links to `integrations.riskTest.url` through `HealthAction` (copy is `pending()`, from the plan).
- **R-HOME-7** The page shall render the owner closing section ("Join us…") with a Get Involved button, direct links to `#volunteer` and `#partner`, and an inline `EmailSignup`.
- **R-HOME-8** (Phase 2) While motion is allowed, the page shall draw the path motif once on load and extend it between sections as the visitor scrolls.

## ABOUT (`/about/`)
- **R-ABOUT-1** The page shall render the `h1` "About Steady Strides" and the owner Mission, Vision, Purpose, and Who We Serve sections verbatim.
- **R-ABOUT-2** The page shall contain a finished "Our Story" card (text, founder name/title, photo). While `story` is null, previews show it with ContentSlot boxes (OWNER-06), and production hides it.
- **R-ABOUT-3** The page shall contain a finished "Our Team" grid of `TeamMember` cards. While `team` is empty, previews show 3 dashed sample cards (OWNER-07), and production hides the section.
- **R-ABOUT-4** The page shall end with CTAs to `/get-involved/#partner` and `/why-it-matters/`.

## OUR APPROACH (`/approach/`)
- **R-APPR-1** The page shall render the `h1` "Our Approach" and the owner intro.
- **R-APPR-2** The page shall render the six owner focus areas as an unnumbered list of `FocusAreaItem`s.
- **R-APPR-3** The page shall render `#upcoming`. While `approach.events` is empty, it shows the owner fallback ("Programs are coming soon. Sign up below to be the first to hear.") followed by `EmailSignup`.
- **R-APPR-4** The page shall render `HealthAction` links to the risk test and the National DPP locator.
- **R-APPR-5** The page shall render the full owner health disclaimer in the body.
- **R-APPR-6** The page shall end with a contact CTA (`/contact/?interest=programs`).

## WHY IT MATTERS (`/why-it-matters/`)
- **R-WHY-1** The page shall render the `h1` "The Need in Ohio" and the owner opening line.
- **R-WHY-2** The page shall render each factual sentence in the owner opening paragraph as a `Claim` with citations.
- **R-WHY-3** The page shall render the owner sections "Health is shaped by everyday life", "Who is hit hardest", "The good news", and the call-out, verbatim.
- **R-WHY-4** The page shall render `#sources`, an ordered list of every source cited on the page.
- **R-WHY-5** If any claim on the page is blocked or unsourced, then production shall leave it out, and previews shall badge it (X-CITE-2).
- **R-WHY-6** The page shall end with CTAs to `/get-involved/` and the Donate target (`donateHref()`).

## GET INVOLVED (`/get-involved/`)
- **R-INV-1** The page shall render the `h1` "Get Involved" and the owner intro.
- **R-INV-2** The page shall render four anchored sections in owner order: `#volunteer`, `#partner`, `#donate`, `#stay-connected`, each with the owner text.
- **R-INV-3** `#volunteer` shall contain the `volunteer` form. `#partner` shall contain the `partner` form. `#stay-connected` shall contain `EmailSignup`.
- **R-INV-4** While `donations` is false, `#donate` shows the owner Donate text, the "coming soon" `ui()` line, and a link to `#stay-connected`. While it is true, `#donate` shows a donate button to the platform.
- **R-INV-5** While `irsApproved` is true, `#donate` shows the owner donation note with the EIN.
- **R-INV-6** When the page is opened with a hash, the target section heading shall be visible below the sticky header (`scroll-margin-top`).

## CONTACT (`/contact/`)
- **R-CON-1** The page shall render the `h1` "Contact Us" and the owner intro.
- **R-CON-2** The page shall render the `contact` form with the brief's fields: Name, Email, Organization (optional), I'm interested in (Volunteering / Partnership / Programs / Donating / Other), Message.
- **R-CON-3** When the URL has `?interest=<value>` and the value matches an option, the dropdown shall preselect it (JS enhancement).
- **R-CON-4** The page shall list the contact details that exist: Email (`mailto:`), Phone (`tel:`, optional), Location ("Columbus, Ohio" plus mailing address if supplied), and social links. Missing items are omitted.

## PRIVACY (`/privacy/`)
- **R-PRIV-1** The page shall describe in plain language what each form collects, where it goes (Netlify, plus the email provider for the newsletter), who sees it, how to ask for deletion, and that analytics is cookie-free. All copy is `pending()` until the owner approves it.
- **R-PRIV-2** The page shall show a "Last updated" date taken from `privacy.ts`.

## THANKS (`/thanks/`)
- **R-THX-1** The page shall show the success message for the form named in `?form=`. With no JS or an unknown value, it shows a generic success message.
- **R-THX-2** The page shall be `noindex` and excluded from the sitemap.

## 404
- **R-404-1** The 404 page shall have a plain-language `h1`, links to Home, Get Involved, and Contact, and `noindex`.

## FUTURE PAGES (`/resources/`, `/news/`, `/events/`, `/reports/`)
- **R-FUT-1** Each future page shall exist as source in `src/future/` with an empty-state body and its own SEO entry.
- **R-FUT-2** While its flag is false, the page shall satisfy X-FLAG-2.
- **R-FUT-3** When its flag is set true, the page shall build, appear in nav or footer as set in `routes.ts`, and appear in the sitemap with no other code change.
