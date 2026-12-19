# P3-AUD-04 — Copy, readability, and pending inventory audit

## Verdict

Every reviewed `owner()` string matches the owner brief under the repository’s verbatim normalization. Phase 3 remains blocked by 41 runtime pending strings and 35 distinct grade warnings across `ui()` and `pending()`. The owner approval tables cover both branches of the Privacy contact link. A separate copy finding covers a shared form note that understates the recorded uses.

Audited `2b346cd4abaac169e567ccfccb124868f681ce2e` from `origin/swarm/p3` with Node 24.24.0 and matching cached dependencies. The audit uses the local [owner brief](../../docs/owner-content-brief.md), [flags register](../../docs/flags-register.md), decision log and design §3.7. The decision log contained no recorded approvals at this revision.

| Check | Result |
| --- | --- |
| `npm test -- copy` | Exit 0. Four tests passed, including verbatim comparison, decision references and filler scan. Logged 41 pending registry entries. |
| `npm test -- readability` | Exit 0. Two tests passed in warning mode. Reported 72 unique owner strings and 35 unique authored strings above grade 8. |
| `SS_PHASE=3 npm test -- copy readability` | Exit 1 as expected. Four tests passed and two failed on pending copy and authored readability. The 35 warnings consist of 29 UI strings and seven pending strings, with “Privacy” appearing in both sets. |
| `CONTEXT=production npm run build` plus rendered-copy scan | Nine HTML pages built. No rendered “Submit” or “Click here,” including link/button text, ARIA labels, titles, alt text and placeholders. Found all four form action labels and six instances of the shared reply-only note. |

### Coverage and form copy

- A source scan located calls in `src/content`, route config, production Astro components and development fixtures. It followed the Privacy `draft()` wrapper and separately checked conditional templates. The owner inventory covers 151 call sites and 108 unique strings. Tests load 101 of those unique strings from the runtime content graph. Matching strips Markdown asterisks and collapses brief whitespace. It preserves spelling, case and punctuation. Every owner row links the exact source call and a matching brief line. The copyright build year is the documented AGENT-05/DN-14 exception outside `owner()`.
- The UI inventory contains 135 unique strings or templates at 149 call sites. Grades come from `scripts/readability.mjs` and use the unrounded test threshold of 8. A high grade on a one-word label is evidence of the current check's behavior. For example, “Evenings” and “Privacy” each score 20.20. Preserve the meaning and recognizable labels when choosing a revision.
- Form action copy uses concrete verbs: “Send message,” “Send volunteer form,” “Send partner request,” and “Join the list.” Validation directs users to an action, such as “Enter your name” and “Write your message.” The error and success states contain no apology. “Message sent.” and “Request sent.” are terse status fragments. “We got your message.” and “We got your request.” are active-voice options if a fuller confirmation is useful.
- Production hides the unsourced numeric-statistic paragraphs and the preview-only notices. This audit compares wording and provenance. Statistical verification is tracked separately under OWNER-01 / P3-CNT-04.

## Findings and routing

| ID | Severity | File and owning lane | Evidence | Fix or decision needed |
| --- | --- | --- | --- | --- |
| COPY-01 | Must | `src/content/pages/{home,approach,involved,privacy,why}.ts` · L-CNT-A / L-CNT-B · P3-CNT-06A/B | Phase 3 pending check fails. DN-19, DN-20 and DN-24 are open, including conditional Privacy and provider copy. | Get an answer for each pending row. Replace or record exact approved wording and convert the calls to `approved()` with the recorded DN. Recheck Privacy with launch settings. |
| COPY-02 | Must | `src/config/routes.ts`, `src/content/{forms,site,sources}.ts`, `src/content/pages/*.ts`, `src/content/future/*.ts` · L-CNT-A / L-CNT-B / CORE / CITATIONS | Phase 3 readability check fails on 35 distinct strings. Inventory records each score and targeted UI options. Route labels and short interface strings must keep their navigation meaning. | Apply eligible UI tightening and resolve pending wording through the owner. Review familiar short labels in context. If keeping a recognizable label requires a scoring exception, document and approve that exact exception with QA-TOOLS before changing the check. Run both strict tests again. |
| COPY-03 | Must | `src/config/routes.ts:102–132`, `src/content/future/{events,news,reports,resources}.ts` · CORE / L-CNT-B · Integrator / P3-CNT-06B | Ten unique future-page strings in the registry have no decision ID, even when all four pages are off. | Ask the owner to approve or replace each future string, or explicitly decide how disabled drafts are gated. Record a decision ID and apply it to both route labels and content. Have the Integrator assign route-config ownership for the fix. Keep the feature flags off until their launch tasks. |
| COPY-04 | Should | `src/content/pages/involved.ts` · L-CNT-A · P3-CNT-06A | DN-12 / AGENT-03. The partner sentence matches the brief at line 124, including the missing punctuation before “let's.” | Owner question: may we add the colon in “community organizations: let's bring programs to your neighbors” or would you prefer different exact wording? |
| COPY-05 | Should | `src/content/pages/{home,involved,contact,why}.ts`, `src/config/routes.ts` · L-CNT-A / L-CNT-B / CORE · P3-CNT-06A/B and Integrator | DN-13 / AGENT-04. “Who We Are,” “Get Involved,” and “Contact Us” use title case. “Who is hit hardest” uses sentence case. 72 unique owner registry strings score above 8 and remain owner copy. | Owner question: keep the brief's mixed case, or approve sentence case such as “Who we are,” “Get involved,” and “Contact us”? Choose whether to simplify any high-grade passages in the owner inventory, then supply or approve the exact wording. |
| COPY-06 | Must | `src/content/forms.ts:229`, `src/components/{Form,EmailSignup}.astro`, `src/content/pages/privacy.ts:32` · L-CNT-A / L-CNT-B / FORMS · P3-CNT-06A/B, P3-FIX-FORMS | “We only use this to reply to you.” appears six times in the production build, including newsletter. The Privacy draft describes planning with volunteers/partners and sending news to sign-ups. Newsletter success copy also promises future updates. | Under DN-19 ask the owner to confirm the uses and privacy inbox. Use the neutral link “See how we use your data” or approved form-specific notes, and cross-check every submission, newsletter and Privacy state against the chosen providers. |
| COPY-07 | Should | `src/content/pages/privacy.ts:38–74`, `src/pages/privacy.astro`, `src/config/integrations.ts` · L-CNT-B / CORE · P3-CNT-06B and P3-CFG-01 | DN-19 / OWNER-14. Draft shows the fixed date 2026-12-18. The registry only evaluates the default Netlify provider text and contact-form link. Email and analytics display conditions differ when integrations change. | Confirm the approved revision date, deletion contact, provider names and analytics wording. Retest the active and alternate rendering branches. |
| COPY-08 | Could | `src/components/ContentSlot.astro:19`, `src/dev/Gallery.astro`, `src/dev/fixtures/**` · BLOCKS / CORE / component owners | The runtime tests glob content modules, so inline component and gallery (including dev-only duplicates) do not add coverage. Example preview label “Photo needed” scores 8.79. Gallery strings and scores are included below. | “Add a photo” scores 1.31 for the preview label. Reuse approved live wording in fixtures that mirror live copy. Review demo-only text independently when editing fixtures. |

## Other owner handoffs

| Decision | Evidence and lane | Owner question |
| --- | --- | --- |
| DN-02 with OWNER-01, AGENT-01/02 | `src/content/pages/why.ts`, `src/content/sources.ts` · P3-CNT-04 | Can you provide a source for each held sentence or approve a documented replacement? If none lands, should we approve a standalone transition in place of “These gaps are not limited to Appalachia”? |
| DN-04 / DN-09 / OWNER-03 | `src/content/site.ts` · P3-CNT-02 | What public inbox, optional phone or mailing address, and social links should appear? Should privacy requests use the same inbox? |
| DN-06 / OWNER-06 and OWNER-07 | `src/content/pages/about.ts` · P3-CNT-03 | Can you send the founder story and team names, titles and bios to use verbatim? |
| DN-08 / OWNER-15 | `src/content/forms.ts`, `src/content/pages/involved.ts` · P3-CNT-07 | Approve the proposed volunteer and partner questions and availability choices, or send exact replacements and approved volunteer-role copy? |
| OWNER-12 and AGENT-17 | `src/content/pages/approach.ts`, `src/content/future/events.ts` · P3-CNT-06B / future launch | Are there confirmed program dates, places and sign-up links to replace the owner’s approved fallback? |
| DN-10 / DN-25 | `src/content/pages/involved.ts`, `src/content/site.ts` · P3-CNT-06A / P3-CFG-01 | Keep the gold Donate link pointing to the interim message until the platform opens? What platform URL and confirmed IRS/EIN details should the launch use? |
| DN-16 / DN-17 / DN-23 | `src/config/integrations.ts`, `src/content/pages/privacy.ts` · P3-CFG-01 / P3-LCH-01 | Which signup and analytics providers will launch, and who owns the Netlify project and notifications? Which of those details should the Privacy draft describe? |

## Pending inventory and approve-or-replace questions

The default registry evaluates 41 distinct strings. This source inventory lists those 41 plus the inbox-only “Email us” branch. Repeated wording is shown once with every call site. Future drafts without a DN need an owner decision for launch or an explicit disabled-page deferral. Gallery occurrences share the decision of the live wording they duplicate.

### DN-19

| Current wording | F-K grade | Source | Owner question |
| --- | ---: | --- | --- |
| Privacy | 20.20 | `src/content/pages/privacy.ts:19` | Keep “Privacy” as the page title, use “How we use your data,” or send another title? |
| What we collect | 1.31 | `src/content/pages/privacy.ts:27` | Approve this collection heading, or send a replacement? |
| Our forms ask for these details. | 0.52 | `src/content/pages/privacy.ts:28` | Approve this introduction to the form-field list, or send a replacement? |
| How we use it | 0.00 | `src/content/pages/privacy.ts:31` | Approve this use heading, or send a replacement? |
| Our team uses these details to reply and to plan work with volunteers and partners. We send news if you sign up. | 3.72 | `src/content/pages/privacy.ts:32` | Confirm that these are the intended uses for form data and mailing-list sign-ups. Approve this description or send the corrected wording? |
| Where it goes | 0.00 | `src/content/pages/privacy.ts:37` | Approve this storage heading, or send a replacement? |
| Your contact, volunteer, and partner forms go to Netlify. Your email sign-up goes to Netlify. (default providers; names are dynamic) | 5.97 | `src/content/pages/privacy.ts:38` | Confirm where the three forms and newsletter sign-ups go at launch. Approve this provider-dependent wording or send a correction? |
| How we share it | 0.00 | `src/content/pages/privacy.ts:43` | Approve this sharing heading, or send a replacement? |
| We don't sell your data. We share it only with the services listed here. We don't use ad cookies. | 2.41 | `src/content/pages/privacy.ts:44` | Confirm the sales, service-sharing and ad-cookie statements against the planned launch setup. Approve this text or send the corrected wording? |
| Don't send medical details through our forms. We're not a medical provider. | 5.43 | `src/content/pages/privacy.ts:48` | Approve this instruction about medical details, or send a replacement? |
| We count site visits and do this without cookies. | 3.65 | `src/content/pages/privacy.ts:51` | If visit analytics are enabled, confirm the selected setup uses no cookies. Approve this statement for that setup or send the corrected wording? |
| Your choices | 2.89 | `src/content/pages/privacy.ts:53` | Approve this choices heading, or send a replacement? |
| You can ask us to delete your data. | 2.28 | `src/content/pages/privacy.ts:54` | Approve this deletion statement, or send a replacement? Who handles these requests and what contact method should the page give? |
| Contact form | 2.89 | `src/content/pages/privacy.ts:60` | Approve this form label, or send a replacement? |
| Form to volunteer | 5.25 | `src/content/pages/privacy.ts:61` | Approve this form label, or send a replacement? |
| Partner form | 2.89 | `src/content/pages/privacy.ts:62` | Approve this form label, or send a replacement? |
| Email sign-up | 1.31 | `src/content/pages/privacy.ts:63` | Approve this form label, or send a replacement? |
| Health details | 2.89 | `src/content/pages/privacy.ts:67` | Approve this heading for the health-details note, or send a replacement? |
| Site visits | 2.89 | `src/content/pages/privacy.ts:68` | Approve this analytics heading if the section is turned on, or send a replacement? |
| Last updated on | 5.25 | `src/content/pages/privacy.ts:69` | Approve this date label and the displayed December 18, 2026 date, or give the actual approved revision date? |
| Email us (configured-email branch only) | 2.89 | `src/content/pages/privacy.ts:73` | Approve this link label for when an inbox exists, or send a replacement? Which inbox should handle privacy requests? |
| Use the contact form | 0.72 | `src/content/pages/privacy.ts:74` | Approve this link label while there is no privacy inbox listed, or send a replacement? |

### DN-20

| Current wording | F-K grade | Source | Owner question |
| --- | ---: | --- | --- |
| Take the 1-minute risk test | 0.52 | `src/content/future/resources.ts:24` | Approve this action label for the disabled Resources page, or send a replacement? |
| This isn't a diagnosis. Talk with your doctor about your results. | 3.72 | `src/content/future/resources.ts:27`, `src/content/pages/approach.ts:80`, `src/content/pages/home.ts:72`, `src/dev/fixtures/HealthAction.astro:6`, `src/dev/fixtures/HealthDisclaimer.astro:7` | Approve this risk-test note on Home, Our Approach and any future Resources page, or send replacement wording? |
| Find a CDC-recognized program | 7.60 | `src/content/future/resources.ts:33` | Approve this program-link label on the disabled Resources page, or send a replacement? |
| The National Diabetes Prevention Program lists lifestyle change programs, including online options. | 14.66 | `src/content/future/resources.ts:36`, `src/content/pages/approach.ts:89`, `src/dev/fixtures/HealthAction.astro:14` | Approve this program description for Our Approach and future Resources, or prefer “Find a program from the National Diabetes Prevention Program. Some programs meet online.”? |
| For education only. Ask your doctor if a program is right for you. | 4.19 | `src/content/future/resources.ts:40`, `src/content/pages/approach.ts:93`, `src/dev/fixtures/HealthAction.astro:10` | Approve this short note beside the program finder and on future Resources, or send replacement wording? |
| Tools you can use today | 0.52 | `src/content/pages/approach.ts:75` | Approve this Our Approach heading, or send a replacement? |
| Check your risk | 0.00 | `src/content/pages/home.ts:63` | Approve this Home heading, or send a replacement? |
| Answer a few quick questions to learn your risk for prediabetes. It's free and takes about a minute. | 4.96 | `src/content/pages/home.ts:64` | Approve this Home explanation, including “free” and “about a minute” for the linked test, or send wording that omits details you cannot confirm? |
| Online giving is coming soon. Join our email list to hear when it opens. | 3.15 | `src/content/pages/involved.ts:32` | Approve this Donate fallback while online giving is off, or send replacement wording? |

### DN-24

| Current wording | F-K grade | Source | Owner question |
| --- | ---: | --- | --- |
| Diabetes is not distributed equally across Ohio. See who is hit hardest, what shapes the risk, and how prevention helps. | 7.78 | `src/content/pages/why.ts:51` | Approve this search description for Why It Matters, or send a replacement? |

### Disabled future pages without a DN

| Current wording | F-K grade | Source | Owner question |
| --- | ---: | --- | --- |
| Resources | 20.20 | `src/config/routes.ts:102`, `src/content/future/resources.ts:11` | Approve this label for the disabled page, or send the replacement name for the menu and heading? |
| News | 0.00 | `src/config/routes.ts:112`, `src/content/future/news.ts:11` | Approve this label for the disabled page, or send the replacement name for the menu and heading? |
| Events | 8.40 | `src/config/routes.ts:122`, `src/content/future/events.ts:4` | Approve this label for the disabled page, or send the replacement name for the menu and heading? |
| Reports and financials | 9.18 | `src/config/routes.ts:132`, `src/content/future/reports.ts:10` | Keep this disabled-page name, use “Reports and finances,” or send another name? |
| Upcoming Steady Strides programs and events in Ohio communities. | 12.83 | `src/content/future/events.ts:11` | Approve this description for the disabled Events page, or send a shorter description and confirm which communities it covers? |
| Sign up for this event | 0.52 | `src/content/future/events.ts:19` | Approve this event action label, or send the wording you want before event sign-ups open? |
| News and updates from Steady Strides in Ohio. | 6.71 | `src/content/future/news.ts:18` | Approve this search description for the disabled News page, or send replacement wording? |
| No posts yet. | 0.00 | `src/content/future/news.ts:20` | Approve this empty-state message, or send a replacement? |
| Annual reports and financial information from Steady Strides. | 12.61 | `src/content/future/reports.ts:17` | Approve this description for the disabled Reports page, or give us simpler wording that matches the reports you will publish? |
| Free tools and handouts from Steady Strides to help you learn your diabetes risk and find support in Ohio. | 7.97 | `src/content/future/resources.ts:18` | Approve this description for the disabled Resources page, or send replacement wording that matches the resources you will offer? |

## UI inventory and tightening proposals

Rows marked **Strict** are above grade 8 in the runtime Phase 3 suite. **Outside suite** flags an above-grade string present only in component or gallery code. Blank proposal cells indicate no change proposed. Context-dependent templates show the grade as variable. All alternatives shown with a score were checked using the project function.

| Current wording | F-K grade | Source | Result | Proposed wording or disposition |
| --- | ---: | --- | --- | --- |
| (opens in a new tab) | 0.52 | `src/content/site.ts:49` |  |  |
| (optional) | 20.20 | `src/content/forms.ts:213` | **Strict** | “(you can skip this)” (0.00) |
| Approach photo | 8.79 | `src/content/pages/approach.ts:109` | **Strict** | “Photo for Our Approach” (3.67) |
| Back to text | 0.00 | `src/content/sources.ts:65` |  |  |
| Calendar | 20.20 | `src/dev/fixtures/Icon.astro:42` | **Outside suite** |  |
| Card needed | 2.89 | `src/components/ContentSlot.astro:21` |  |  |
| Check these and try again: | 0.52 | `src/content/forms.ts:216` |  |  |
| Check your internet connection and try again. | 7.37 | `src/content/forms.ts:7` |  |  |
| Choose a type of organization. | 7.60 | `src/content/forms.ts:223` |  |  |
| Choose one | 0.00 | `src/content/forms.ts:46`, `src/content/forms.ts:108`, `src/content/forms.ts:160` |  |  |
| Choose what you're interested in. | 5.24 | `src/content/forms.ts:220` |  |  |
| Church | 0.00 | `src/content/forms.ts:161` |  |  |
| Citation example | 20.59 | `src/dev/fixtures/Claim.astro:10`, `src/dev/fixtures/Claim.astro:16`, `src/dev/fixtures/Claim.astro:22` | **Outside suite** |  |
| Citation example in running text, long enough to wrap, so the footnote can be checked against the line gap above and below it. | 10.82 | `src/dev/fixtures/Citation.astro:18` | **Outside suite** |  |
| City or county | 5.25 | `src/content/forms.ts:97`, `src/content/forms.ts:174` |  |  |
| Clinic | 8.40 | `src/content/forms.ts:162` | **Strict** | “A health clinic” (1.31) |
| Close | 0.00 | `src/content/site.ts:48` |  |  |
| Community organization | 38.29 | `src/content/forms.ts:167` | **Strict** | “A group that serves the area” (2.48) |
| Community photo | 20.59 | `src/dev/fixtures/ContentSlot.astro:16` | **Outside suite** |  |
| Component gallery | 20.59 | `src/dev/Gallery.astro:9` | **Outside suite** |  |
| Contact email | 8.79 | `src/dev/fixtures/ContentSlot.astro:25` | **Outside suite** |  |
| Default | 8.40 | `src/dev/fixtures/Form.astro:8` | **Outside suite** |  |
| Don't fill this out: | 0.00 | `src/content/forms.ts:214` |  |  |
| Donation platform link | 9.18 | `src/content/pages/involved.ts:52` | **Strict** | “Link to give online” (0.72) |
| Email | 8.40 | `src/content/forms.ts:83`, `src/content/forms.ts:142` | **Strict** | “Add your email” (1.31) |
| Email address | 8.79 | `src/content/forms.ts:199` | **Strict** | “Add your email” (1.31) |
| end: settles into the last section | 4.45 | `src/dev/fixtures/PathSegment.astro:12` |  |  |
| Enter an email address like name@example.com. | 6.71 | `src/content/forms.ts:226` |  |  |
| Enter your city or county. | 5.24 | `src/content/forms.ts:224` |  |  |
| Enter your email address. | 6.62 | `src/content/forms.ts:219` |  |  |
| Enter your name. | 1.31 | `src/content/forms.ts:218` |  |  |
| Enter your organization's name. | 12.52 | `src/content/forms.ts:222` | **Strict** | “Enter your group's name.” (0.72) |
| Evenings | 20.20 | `src/content/forms.ts:110` | **Strict** | Keep the familiar option until DN-08 confirms a time range. Use a term like “After 5 pm” only if the owner wants that cutoff. |
| Example email link | 9.18 | `src/dev/fixtures/ExternalLink.astro:14` | **Outside suite** |  |
| Example phone link | 5.25 | `src/dev/fixtures/ExternalLink.astro:16` |  |  |
| Example role | 8.79 | `src/dev/fixtures/TeamMember.astro:7` | **Outside suite** |  |
| Example Team Member | 9.18 | `src/dev/fixtures/TeamMember.astro:13` | **Outside suite** |  |
| Example Team Member with an Image | 6.42 | `src/dev/fixtures/TeamMember.astro:16` |  |  |
| Failure | 8.40 | `src/dev/fixtures/Form.astro:11` | **Outside suite** |  |
| Find a CDC-recognized program | 7.60 | `src/content/pages/approach.ts:86`, `src/dev/fixtures/Button.astro:67`, `src/dev/fixtures/ExternalLink.astro:8`, `src/dev/fixtures/HealthAction.astro:30` |  |  |
| Find a CDC-recognized program near you | 5.68 | `src/dev/fixtures/ExternalLink.astro:19` |  |  |
| Focus areas | 8.79 | `src/content/pages/approach.ts:15` | **Strict** | “What we focus on” (0.72) |
| Food pantry | 2.89 | `src/content/forms.ts:164` |  |  |
| Footer | 8.40 | `src/content/site.ts:45` | **Strict** | “Footer links” (2.89) |
| Forced static (what reduced motion, print, and Firefox show) | 8.90 | `src/dev/fixtures/PathSegment.astro:13` | **Outside suite** |  |
| Founder line | 2.89 | `src/content/pages/about.ts:59` |  |  |
| Get in touch | 0.00 | `src/content/pages/home.ts:24` |  |  |
| Hero photo | 8.79 | `src/content/pages/home.ts:97`, `src/dev/fixtures/ContentSlot.astro:10` | **Strict** | “Home lead photo” (1.31) |
| hero: draws once on load (1.2s, gold 150ms later) | 2.34 | `src/dev/fixtures/PathSegment.astro:9` |  |  |
| How Steady Strides handles the information you share through our forms. | 6.94 | `src/content/pages/privacy.ts:22` |  |  |
| How would you like to work together? | 2.31 | `src/content/forms.ts:181` |  |  |
| Invalid | 20.20 | `src/dev/fixtures/Form.astro:9` | **Outside suite** |  |
| Join the email list | 0.72 | `src/content/pages/involved.ts:37` |  |  |
| Join the list | 0.00 | `src/content/forms.ts:205` |  |  |
| Join us photo | 1.31 | `src/content/pages/home.ts:98` |  |  |
| Light surface | 2.89 | `src/dev/fixtures/Button.astro:12` |  |  |
| Mailing address | 8.79 | `src/content/pages/contact.ts:18` | **Strict** | “Where to send mail” (0.00) |
| Main | 0.00 | `src/content/site.ts:44` |  |  |
| Menu | 8.40 | `src/content/site.ts:47` | **Strict** | “Open site links” (1.31) |
| Message sent. | 2.89 | `src/content/forms.ts:66` |  |  |
| Mist section | 2.89 | `src/dev/fixtures/Section.astro:19` |  |  |
| Mist surface | 2.89 | `src/dev/fixtures/Button.astro:13` |  |  |
| Name | 0.00 | `src/content/forms.ts:76` |  |  |
| Navy section | 8.79 | `src/dev/fixtures/Section.astro:27` | **Outside suite** |  |
| Navy surface | 8.79 | `src/dev/fixtures/Button.astro:14` | **Outside suite** |  |
| Not sure yet | 0.00 | `src/content/forms.ts:112` |  |  |
| On this page | 0.00 | `src/content/site.ts:51` |  |  |
| Organization name | 20.59 | `src/content/forms.ts:149` | **Strict** | “Name of your group” (0.00) |
| Other | 8.40 | `src/content/forms.ts:169` | **Strict** | “Other type” (2.89) |
| Other ways to reach us | 0.52 | `src/content/pages/contact.ts:14` |  |  |
| Paper section | 8.79 | `src/dev/fixtures/Section.astro:12` | **Outside suite** |  |
| Partner photo | 8.79 | `src/content/pages/involved.ts:51` | **Strict** | “Photo of a group we work with” (0.63) |
| Phone | 0.00 | `src/content/forms.ts:90` |  |  |
| Photo needed | 8.79 | `src/components/ContentSlot.astro:19` | **Outside suite** | “Add a photo” (1.31) |
| Please don't include medical details. | 7.60 | `src/content/forms.ts:61` |  | “Leave out health details.” (0.72) |
| Preview build · Missing owner content: | 7.60 | `src/content/future/preview-notice.ts:5` |  |  |
| Privacy | 20.20 | `src/config/routes.ts:80`, `src/content/forms.ts:230`, `src/content/pages/privacy.ts:21` | **Strict** | “How we use your data” (0.52) |
| Quick actions | 2.89 | `src/content/site.ts:46` |  |  |
| Request sent. | 2.89 | `src/content/forms.ts:189` |  |  |
| School | 0.00 | `src/content/forms.ts:163` |  |  |
| See all events | 1.31 | `src/content/pages/approach.ts:108` |  |  |
| Send message | 2.89 | `src/content/forms.ts:64` |  |  |
| Send partner request | 5.25 | `src/content/forms.ts:187` |  |  |
| Send us a message | 0.72 | `src/content/pages/contact.ts:13` |  |  |
| Send volunteer form | 5.25 | `src/content/forms.ts:123` |  |  |
| Sending | 8.40 | `src/dev/fixtures/Form.astro:10` | **Outside suite** |  |
| Sending… | 8.40 | `src/content/forms.ts:215` | **Strict** | “Sending now…” (2.89) |
| Shorten this to {max} characters or fewer. | 5.68 | `src/content/forms.ts:227` |  |  |
| Sign up for this event | 0.52 | `src/content/pages/approach.ts:107` |  |  |
| Skip to main content | 0.72 | `src/content/site.ts:43` |  |  |
| Social media | 8.79 | `src/dev/fixtures/ContentSlot.astro:28` | **Outside suite** |  |
| Source ${number}: ${publisher} | Varies | `src/content/sources.ts:68` | Conditional |  |
| Source link missing | 1.31 | `src/content/sources.ts:64` |  |  |
| Source list | 0.00 | `src/content/pages/why.ts:113` |  |  |
| Sources | 8.40 | `src/content/sources.ts:66` | **Strict** | “Sources and links” (1.31) |
| Square photo | 2.89 | `src/dev/fixtures/ContentSlot.astro:22` |  |  |
| Steady Strides home | 5.25 | `src/content/site.ts:50` |  |  |
| Steady Strides logo | 9.18 | `src/dev/fixtures/Img.astro:8` | **Outside suite** |  |
| Steady Strides mark used as a fixture image | 6.71 | `src/dev/fixtures/TeamMember.astro:18` |  |  |
| Story photo | 8.79 | `src/content/pages/about.ts:60` | **Strict** | “Photo for Our Story” (3.67) |
| Story text | 2.89 | `src/content/pages/about.ts:58` |  |  |
| Success | 8.40 | `src/dev/fixtures/Form.astro:12` | **Outside suite** |  |
| Take the 1-minute risk test | 0.52 | `src/content/pages/approach.ts:77`, `src/content/pages/home.ts:69`, `src/dev/fixtures/HealthAction.astro:23` |  |  |
| Take the CDC risk test | 0.00 | `src/dev/fixtures/ExternalLink.astro:11` |  |  |
| Take the risk test | 0.00 | `src/dev/fixtures/HealthDisclaimer.astro:17` |  |  |
| Team member | 2.89 | `src/dev/fixtures/ContentSlot.astro:26` |  |  |
| Team member card | 1.31 | `src/content/pages/about.ts:61` |  |  |
| Text needed | 2.89 | `src/components/ContentSlot.astro:20` |  |  |
| Thanks for offering your time. | 2.88 | `src/content/forms.ts:125` |  |  |
| Thanks. We got your form. | 0.00 | `src/content/pages/thanks.ts:7` |  |  |
| The link may be old or mistyped. Try one of these: | 0.50 | `src/content/pages/notfound.ts:7` |  |  |
| This sample appears only in the component gallery. | 9.66 | `src/dev/fixtures/TeamMember.astro:8` | **Outside suite** |  |
| to-left: draws as it scrolls into view | 0.80 | `src/dev/fixtures/PathSegment.astro:10` |  |  |
| to-right: same, opposite side, on mist | 2.31 | `src/dev/fixtures/PathSegment.astro:11` |  |  |
| Type of organization | 13.11 | `src/content/forms.ts:156` | **Strict** | “What kind of group is it?” (0.00) |
| Unsourced claim · OWNER-01 | 9.18 | `src/content/sources.ts:63` | **Strict** | “Claim needs a source · OWNER-01” (0.52) |
| Unsourced claims: | 8.79 | `src/content/future/preview-notice.ts:6` | **Strict** | “Claims that need a source:” (0.00) |
| Volunteer photo | 14.69 | `src/content/pages/involved.ts:49` | **Strict** | “Photo of people who help” (2.88) |
| Volunteer roles | 14.69 | `src/content/pages/involved.ts:50` | **Strict** | “Ways to help” (0.00) |
| We can't find that page. | 0.00 | `src/content/pages/notfound.ts:6` |  |  |
| We only use this to reply to you. | 2.28 | `src/content/forms.ts:229` |  | “See how we use your data.” (0.52) |
| We'll be in touch by email. | 0.52 | `src/content/pages/thanks.ts:8` |  |  |
| We'll email you about upcoming events. | 8.38 | `src/content/forms.ts:126` | **Strict** | “We'll email you about new events.” (4.45) |
| We'll email you to set up a time to talk. | 1.29 | `src/content/forms.ts:190` |  |  |
| We'll email you when programs and events are announced. | 6.28 | `src/content/forms.ts:208` |  | “We'll email you about new programs and events.” (5.23) |
| We'll reply by email. | 3.67 | `src/content/forms.ts:67` |  |  |
| Weekdays | 8.40 | `src/content/forms.ts:109` | **Strict** | “Mon to Fri” (0.00) |
| Weekends | 8.40 | `src/content/forms.ts:111` | **Strict** | “Sat and Sun” (0.00) |
| What would you like to help with? | 0.00 | `src/content/forms.ts:117` |  |  |
| When are you usually free? | 2.88 | `src/content/forms.ts:104` |  |  |
| Write your message. | 1.31 | `src/content/forms.ts:221` |  |  |
| You can also email us at ${site.contact.email}. | Varies | `src/content/forms.ts:9` | Conditional |  |
| You're on the list. | 0.00 | `src/content/forms.ts:207` |  |  |
| Your form didn't send. | 0.00 | `src/content/forms.ts:6` |  | “We couldn't send the form.” (0.00) |
| Your name | 0.00 | `src/content/forms.ts:135` |  |  |

## Verbatim owner inventory

The final column gives matching line numbers in the owner brief. Grades above 8 inform the DN-13 decision and leave the original wording intact until the owner answers.

| Owner wording | F-K grade | Source | Brief line |
| --- | ---: | --- | --- |
| About | 8.40 | `src/config/routes.ts:40` | 22, 28, 52 |
| About Steady Strides | 9.18 | `src/content/pages/about.ts:5` | 52 |
| All rights reserved. Steady Strides is a nonprofit organization based in Ohio. | 10.35 | `src/content/site.ts:13` | 147 |
| Churches, clinics, schools, food pantries, and community organizations let's bring programs to your neighbors. | 11.78 | `src/content/pages/involved.ts:23` | 124 |
| Clear, practical lessons on diabetes risk, blood sugar, nutrition, and movement. | 11.23 | `src/content/pages/home.ts:40`, `src/dev/fixtures/HighlightList.astro:11`, `src/dev/fixtures/HighlightTile.astro:10` | 42 |
| Columbus, Ohio | 14.69 | `src/content/site.ts:20` | 138 |
| Communities of color experience compounded risk from historic underinvestment, unequal access to care, and lower trust in systems that have not always served them well. | 15.87 | `src/content/pages/why.ts:87` | 109 |
| Communities of color, especially those that are also rural or low-income | 10.72 | `src/content/pages/about.ts:31` | 66 |
| Community-based delivery | 24.91 | `src/content/pages/approach.ts:48` | 84 |
| Community-based delivery. | 24.91 | `src/dev/fixtures/FocusAreaList.astro:38` | 84 |
| Connecting neighbors to care, resources, and the confidence to keep moving forward. | 9.74 | `src/content/pages/home.ts:54`, `src/dev/fixtures/HighlightList.astro:25` | 44 |
| Contact | 8.40 | `src/config/routes.ts:72`, `src/content/pages/approach.ts:100`, `src/content/site.ts:40` | 26, 28, 132, 141 |
| Contact Us | 2.89 | `src/content/pages/contact.ts:4` | 132 |
| Culturally responsive outreach | 20.98 | `src/content/pages/approach.ts:55` | 85 |
| Culturally responsive outreach. | 20.98 | `src/dev/fixtures/FocusAreaItem.astro:9`, `src/dev/fixtures/FocusAreaList.astro:45` | 85 |
| Diabetes is not distributed equally across Ohio. | 14.11 | `src/content/pages/why.ts:56` | 93 |
| Diabetes is shaped by far more than a doctor's visit. Our whole-person approach brings education and support directly into the communities that need them most. | 9.00 | `src/content/pages/approach.ts:7` | 77 |
| Diabetes management literacy | 28.85 | `src/content/pages/approach.ts:27` | 81 |
| Diabetes management literacy. | 28.85 | `src/dev/fixtures/FocusAreaList.astro:17` | 81 |
| Diabetic complications can often be prevented or delayed. It starts with someone showing up in the community to teach, support, and encourage. | 9.62 | `src/content/pages/home.ts:59`, `src/dev/fixtures/CalloutBanner.astro:10` | 46 |
| Donate | 8.40 | `src/content/pages/involved.ts:28`, `src/content/pages/why.ts:103`, `src/content/site.ts:39` | 28, 125 |
| Donating | 20.20 | `src/content/forms.ts:50` | 141 |
| Early screening and support to help people prevent or delay type 1 and 2 diabetic complications. | 10.94 | `src/content/pages/home.ts:47`, `src/dev/fixtures/HighlightList.astro:18` | 43 |
| Education | 32.00 | `src/content/pages/home.ts:39`, `src/dev/fixtures/HighlightList.astro:10`, `src/dev/fixtures/HighlightTile.astro:9` | 8, 42, 153 |
| Education. Prevention. Mobility. | 28.07 | `src/content/site.ts:5` | 8 |
| EIN: | 0.00 | `src/content/site.ts:36` | 128 |
| Email | 8.40 | `src/content/forms.ts:27`, `src/content/site.ts:23` | 126, 136, 141, 145 |
| Empowering underserved Ohio communities to manage diabetes and prevent avoidable complications. | 21.95 | `src/content/site.ts:12` | 145 |
| For many Ohioans, the risk of developing diabetes, and the ability to manage it, depends on whether: | 11.86 | `src/content/pages/why.ts:64` | 100 |
| Fresh, affordable food is nearby | 7.60 | `src/content/pages/why.ts:68` | 101 |
| Get Involved | 8.79 | `src/config/routes.ts:64`, `src/content/pages/home.ts:27`, `src/content/pages/home.ts:83`, `src/content/pages/involved.ts:5`, `src/content/pages/why.ts:102`, `src/content/site.ts:38` | 25, 28, 48, 119 |
| Get updates on programs and events. | 6.42 | `src/content/pages/approach.ts:69`, `src/content/pages/home.ts:90`, `src/content/pages/involved.ts:43`, `src/dev/fixtures/EmailSignup.astro:5` | 126 |
| Health information is understandable, trusted, and culturally relevant | 18.50 | `src/content/pages/why.ts:73` | 104 |
| Health is shaped by everyday life | 6.42 | `src/content/pages/why.ts:63` | 99 |
| Healthier communities are built together. Here is how you can help. | 4.79 | `src/content/pages/involved.ts:6` | 121 |
| Home | 0.00 | `src/config/routes.ts:32`, `src/content/pages/notfound.ts:14`, `src/content/pages/thanks.ts:15` | 21, 28 |
| I'm interested in | 9.18 | `src/content/forms.ts:41` | 141 |
| Join us. | 0.00 | `src/content/pages/home.ts:79` | 48 |
| Location | 20.20 | `src/content/site.ts:25` | 138 |
| Low-income residents and families | 9.96 | `src/content/pages/about.ts:30` | 65 |
| Low-income residents face greater barriers to healthy food, medication, monitoring supplies, and consistent care. | 13.86 | `src/content/pages/why.ts:84` | 108 |
| Message | 8.40 | `src/content/forms.ts:56` | 141 |
| Mobility | 32.00 | `src/content/pages/home.ts:53`, `src/dev/fixtures/HighlightList.astro:24` | 8, 44 |
| Name | 0.00 | `src/content/forms.ts:19` | 71, 141 |
| Nine of the ten Ohio counties with the highest diabetes mortality are in Appalachia. | 10.94 | `src/content/pages/why.ts:37` | 95 |
| Nutrition and physical activity | 18.42 | `src/content/pages/approach.ts:34` | 82 |
| Nutrition and physical activity. | 18.42 | `src/dev/fixtures/FocusAreaList.astro:24` | 82 |
| Organization | 43.80 | `src/content/forms.ts:34` | 7, 141 |
| Other | 8.40 | `src/content/forms.ts:51` | 141 |
| Our Approach | 2.89 | `src/config/routes.ts:48`, `src/content/pages/approach.ts:6` | 23, 28, 75 |
| Our Mission | 2.89 | `src/content/pages/about.ts:13` | 54 |
| Our Purpose | 2.89 | `src/content/pages/about.ts:21` | 60 |
| Our Story | 2.89 | `src/content/pages/about.ts:39` | 69 |
| Our Team | 0.00 | `src/content/pages/about.ts:42` | 71 |
| Our Vision | 2.89 | `src/content/pages/about.ts:15` | 57 |
| Partner with us | 1.31 | `src/content/pages/about.ts:46`, `src/content/pages/home.ts:86`, `src/content/pages/involved.ts:21` | 124 |
| Partnership | 20.20 | `src/content/forms.ts:48` | 141 |
| Phone | 0.00 | `src/content/site.ts:24` | 137 |
| Prevention | 20.20 | `src/content/pages/home.ts:46`, `src/dev/fixtures/HighlightList.astro:17` | 8, 43, 80, 153 |
| Prevention-first education | 17.05 | `src/content/pages/approach.ts:20` | 80 |
| Prevention-first education. | 17.05 | `src/dev/fixtures/FocusAreaList.astro:10` | 80 |
| Programs | 8.40 | `src/content/forms.ts:49` | 87, 141 |
| Programs are coming soon. Sign up below to be the first to hear. | 1.47 | `src/content/future/events.ts:16`, `src/content/pages/approach.ts:64` | 87 |
| Questions, ideas, or want to bring Steady Strides to your community? We'd love to hear from you. | 4.38 | `src/content/pages/contact.ts:5` | 134 |
| Residents of Appalachian and other underserved areas face limited access to primary care, specialists, and education programs. | 17.42 | `src/content/pages/why.ts:81` | 107 |
| Residents of Appalachian and other underserved areas of Ohio | 14.14 | `src/content/pages/about.ts:29` | 64 |
| Residents of Ohio's Appalachian counties experience diabetes rates well above the state and national average, and they are considerably more likely to die from diabetes than their suburban counterparts. | 19.32 | `src/content/pages/why.ts:15` | 95 |
| Share your time and skills at community events and education sessions. | 9.08 | `src/content/pages/involved.ts:16` | 123 |
| Social media | 8.79 | `src/content/site.ts:26` | 139 |
| Sources | 8.40 | `src/content/pages/why.ts:105` | 115 |
| Statewide, Ohio's diabetes mortality rate ranks among the worst in the nation and has risen roughly 18% over the past decade. | 12.27 | `src/content/pages/why.ts:27` | 95 |
| Stay connected | 8.79 | `src/content/pages/approach.ts:68`, `src/content/pages/home.ts:89`, `src/content/pages/involved.ts:42` | 126 |
| Stay connected. | 8.79 | `src/dev/fixtures/EmailSignup.astro:10` | 126 |
| Steady Strides \| Diabetes Prevention & Education in Ohio | 15.80 | `src/content/pages/home.ts:11`, `src/content/site.ts:7` | 153 |
| Steady Strides brings diabetes prevention and management education directly to underserved communities across Ohio. | 20.21 | `src/content/pages/home.ts:19` | 36 |
| Steady Strides empowers underserved Ohio communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care. | 19.35 | `src/content/pages/about.ts:6` | 55 |
| Steady Strides is a 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent allowed by law. | 11.33 | `src/content/site.ts:35` | 128 |
| Steady Strides is an Ohio nonprofit bringing diabetes prevention and management education to underserved communities. | 19.37 | `src/content/pages/home.ts:12`, `src/content/site.ts:8` | 154 |
| Steady Strides is an Ohio nonprofit that empowers underserved communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care. We meet people where they are, with practical, culturally respectful support they can use in everyday life. | 15.72 | `src/content/pages/home.ts:32` | 39 |
| Steady Strides is organized exclusively for charitable and educational purposes. We promote health, wellness, and education among underserved populations in Ohio communities through outreach, health screenings, and disease prevention and management programs. | 18.31 | `src/content/pages/about.ts:22` | 61 |
| Steady Strides steps in where change is still most possible: before diabetes develops, and early enough to prevent serious complications. | 13.45 | `src/content/pages/why.ts:98`, `src/dev/fixtures/CalloutBanner.astro:15` | 113 |
| Steady Strides towards healthier communities. | 14.68 | `src/content/pages/home.ts:6` | 34 |
| The good news | 0.00 | `src/content/pages/why.ts:93` | 111 |
| The information on this website is for education only and is not a substitute for professional medical advice, diagnosis, or treatment. Always talk with your doctor or another qualified health provider about your health. | 12.56 | `src/content/site.ts:16` | 149 |
| The Need in Ohio | 0.72 | `src/content/pages/why.ts:7` | 91 |
| There is a safe place to be physically active | 4.96 | `src/content/pages/why.ts:69` | 102 |
| These gaps are not limited to Appalachia. Underserved communities around Columbus and in Franklin County face many of the same barriers. | 10.42 | `src/content/pages/why.ts:59` | 97 |
| Transportation, insurance, and a consistent primary care provider are within reach | 13.37 | `src/content/pages/why.ts:70` | 103 |
| Type 2 diabetes can often be prevented or delayed, and complications can be reduced, through healthy eating, physical activity, early screening, medication adherence, and ongoing support. These changes work best when someone in the community teaches, models, and reinforces them. That is where Steady Strides comes in. | 12.19 | `src/content/pages/why.ts:94` | 111 |
| Underserved neighborhoods in and around Columbus and Franklin County | 12.83 | `src/content/pages/about.ts:34` | 67 |
| Upcoming programs and events | 9.57 | `src/content/pages/approach.ts:63` | 87 |
| Volunteer | 20.20 | `src/content/pages/home.ts:85`, `src/content/pages/involved.ts:15` | 123, 141 |
| Volunteering | 32.00 | `src/content/forms.ts:47` | 141 |
| We address complications and related conditions, mental and emotional well-being, and connection to screening, primary care, and community resources. | 16.99 | `src/content/pages/approach.ts:42`, `src/dev/fixtures/FocusAreaList.astro:32` | 83 |
| We build trust through local partnerships and respectful engagement with communities that have historically been underserved by the healthcare system. | 15.81 | `src/content/pages/approach.ts:56`, `src/dev/fixtures/FocusAreaItem.astro:10`, `src/dev/fixtures/FocusAreaList.astro:46` | 85 |
| We envision Steady Strides as a trusted source of chronic disease education and preventive health resources for communities throughout Ohio, growing beyond diabetes to help close the health gaps facing underserved populations. | 19.38 | `src/content/pages/about.ts:16` | 58 |
| We help residents understand their risk, recognize prediabetes, and take early, achievable steps to prevent or delay diabetes. | 14.37 | `src/content/pages/approach.ts:21`, `src/dev/fixtures/FocusAreaList.astro:11` | 80 |
| We meet people where they are, so no one has to travel to an urban specialty center to get help. | 7.55 | `src/content/pages/approach.ts:49`, `src/dev/fixtures/FocusAreaList.astro:39` | 84 |
| We share practical, affordable ways to eat well and move more that fit the realities of each community. | 9.79 | `src/content/pages/approach.ts:35`, `src/dev/fixtures/FocusAreaList.astro:25` | 82 |
| We teach blood sugar monitoring, medication adherence, and how blood sugar control connects to long-term health. | 11.17 | `src/content/pages/approach.ts:28`, `src/dev/fixtures/FocusAreaList.astro:18` | 81 |
| Whether you want to volunteer, partner, or support our work, there is a place for you. | 6.14 | `src/content/pages/home.ts:80` | 48 |
| Who is hit hardest | 0.72 | `src/content/pages/why.ts:79` | 106 |
| Who We Are | 0.00 | `src/content/pages/home.ts:31` | 38 |
| Who We Serve | 0.00 | `src/content/pages/about.ts:27` | 22, 63 |
| Whole-health support | 1.31 | `src/content/pages/approach.ts:41` | 83 |
| Whole-health support. | 1.31 | `src/dev/fixtures/FocusAreaList.astro:31` | 83 |
| Why It Matters | 1.31 | `src/config/routes.ts:56`, `src/content/pages/about.ts:47` | 24, 28 |
| Your gift supports community education and outreach across Ohio. | 12.83 | `src/content/pages/involved.ts:29` | 125 |
