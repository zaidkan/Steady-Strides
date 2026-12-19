# P3-AUD-02 — Accessibility audit and screen-reader script

Audited `1c49d54` on `swarm/p3` using the built site, Chrome on Windows, Playwright 1.66.1, and axe-core 4.14.1. The integration branch advanced to `2b346cd` with two audit reports and identical site source. The audit found one must-fix focus defect and one form-landmark improvement. The real NVDA and VoiceOver runs are part of P3-HUM-01 below.

## Findings

| ID | Severity | Criterion | Source and owning lane | Reproduction and evidence | Concrete fix and retest |
| --- | --- | --- | --- | --- | --- |
| AUD-02-01 | must | 2.4.11 Focus Not Obscured (Minimum), affects 2.4.1 bypass | [`Header.astro`](../../src/components/Header.astro#L134), [`BaseLayout.astro`](../../src/layouts/BaseLayout.astro#L57) and [`base.css`](../../src/styles/base.css#L7). **SHELL / CORE → P3-FIX-SHELL** | With JavaScript disabled at 375×800, use the first Tab stop and press Enter. On `/get-involved/` and `/contact/`, focus goes to `#main`, but the H1 starts at y=128 under the sticky header, which extends to y=418. On `/get-involved/`, two focused Privacy links at y=393–415 were fully under that header. At 316×232, equivalent to the audited 400% viewport, the fallback header filled the viewport. Hit tests found 18 fully hidden focus stops on Home, 14 on Contact, and 31 on Get Involved. For example, Contact Name at y=96–145 was entirely covered. | Keep the expanded no-JS mobile navigation in normal flow so it scrolls away. Set the no-JS anchor scroll offset to match that layout. Preserve the enhanced menu and compact sticky header. Retest first Tab → Enter and then Tab through Contact and Get Involved at both sizes with JavaScript enabled and disabled. Require the destination heading and focused controls to be visible. |
| AUD-02-02 | should | 1.3.1 landmarks and navigation usability | [`EmailSignup.astro`](../../src/components/EmailSignup.astro#L25), callers [`approach.astro`](../../src/pages/approach.astro#L59) and [`get-involved.astro`](../../src/pages/get-involved.astro#L142). **FORMS → P3-FIX-FORMS**, with **PAGE-APPR / PAGE-INV → P3-FIX-PAGES** for caller wiring | In `/approach/` and `/get-involved/`, `form[name=newsletter]` renders without `aria-labelledby` or `aria-label`. The role snapshot exposes the field and button directly in the section, but no form landmark. The Home signup appears as the named `Stay connected` form. Other named forms also appear in the same audit. | Let `EmailSignup` accept an existing heading ID, then pass `upcoming-heading` and `stay-connected-heading` from the two sections. Use the name for both the Netlify and external-provider render paths. Check the landmarks list on both screen readers and confirm the fields still announce their labels. |

## Checklist and evidence

| Design §3.7 criterion | Result and evidence |
| --- | --- |
| 1.4.3 / 1.4.11 contrast | Pass for sampled text, field boundaries and focus indicators. Computed colors gave 5.25:1 for navy text on gold, 8.26:1 for field borders on paper, 7.56:1 on mist, and at least 5.25:1 for the navy/gold focus pair. The Donate fill against paper was 2.67:1. Its visible navy label and prominent position in the action group identify the control, and its focus outline has sufficient contrast. Gold rules are decorative. Axe flagged some overlaid or forced-color text for manual review. Computed colors for the menu, alert and success states, footer, and form controls supplied the additional checks. [W3C non-text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| 2.4.1 bypass | The skip link was the first stop and Enter gave `#main` focus on all 9 routes. The no-JS fallback can cover the visual destination. See AUD-02-01. |
| 2.4.7 / 2.4.13 focus | At 375px and 1280px, all 167 and 209 sequential stops respectively exposed a visible 3px outline with a 2px offset. Checked both navy and gold rings. This verifies the project's ring geometry and sampled contrast. The obscured fallback is covered by AUD-02-01. |
| 2.4.11 focus not obscured | JS-enhanced traversal passed at 375×800, 1280×800, 667×375, and 316×232. Mobile menus exposed all links at the two native zoom settings. Fails with JS disabled on the routes and sizes in AUD-02-01. |
| 2.5.8 target size | No axe `target-size` violations. Header links, menus, primary actions and inputs had large hit areas. Form Privacy links measured approximately 50×21 CSS px inside a sentence and qualify for the WCAG inline exception. [W3C target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| 3.3.1 / 3.3.3 errors | Pass for all six instances. Empty submission set `aria-invalid`, exposed inline guidance, and moved focus to “Check these and try again”. Enter on its first link moved focus to the input named in the error. Malformed email produced a concrete example. Mocked 503 focused the retry alert. Mocked 200 then focused each success heading. |
| 3.3.7 redundant entry | Pass. Inspected contact, volunteer, partner, and newsletter field lists. Each workflow asks for a value once. Retrying a failed submission preserved entered values. |
| 1.4.10 / 1.4.4 reflow and resize | Native Chromium page zoom used actual factors `2` and `4`, yielding widths of 632 and 316 CSS px from a 1264 CSS px baseline. All 9 routes, all 9 open menus, and the 4 pages with validation summaries had zero page horizontal overflow at each zoom level. Controls and menu links remained reachable with JS enabled. For the JS-off visual obstruction, see AUD-02-01. |
| 2.3.3 reduced motion | Home used `path-draw`, menu transition and success animations with motion allowed. With `prefers-reduced-motion: reduce`, all three had no active animations or transitions, and smooth scrolling changed to `auto`. |
| Heading order and landmarks | One H1 and one main landmark per route. Header and footer landmarks exposed navigation. No forward heading level jumps in the initial rendered trees. Form landmarks are covered by AUD-02-02. |
| Forced colors | All nine routes were traversed at 375px with forced colors. All 167 stops had a visible indicator. Browser system colors replaced the text, form borders and outlines. Mobile menu controls and the form error text stayed identifiable. |

Design §3.7 also asks for two AAA checks, Focus Appearance (2.4.13) and Animation from Interactions (2.3.3). The table records those project checks alongside the AA scope. A browser accessibility tree establishes exposed semantics. Actual announcements still require the human runs in this report. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Command and state results

| Command or browser check | Observed result |
| --- | --- |
| `npm run build` and `npm run verify:a11y` | 9 pages built. Pa11y/axe returned 0 errors on each of the 9 preview routes. |
| `npm run verify:dist` and the production build, dist, and a11y checks with `CONTEXT=production` | Dist checked all 9 HTML pages and built CSS in both contexts. The production a11y run returned 0 errors on all 9 routes. |
| Expanded axe pass | 9 initial mobile states, 9 open mobile menus, 9 initial forced-color states and 18 form states (validation alert, submission failure, success × 6 instances). Zero axe violations in the sampled WCAG 2.0–2.2 A/AA tags. This automated result coexists with the manual findings. |
| Keyboard and accessibility tree | Checked every route at desktop and mobile, every mobile menu, all six form instances, and the four contracted success messages. Excerpts from `locator.ariaSnapshot()` are embedded below so all evidence stays in the authorized report. |
| Production fallback | With JS off, each empty form focused the first required field, exposed the native validation message, and posted zero requests. All six valid forms posted once toward `/thanks/?form=…` and reached “Thanks. We got your form.” via a local mocked 303. The unknown route returned HTTP 404 and the expected H1. The production build also reproduced AUD-02-01 (`#main` focused, H1 top 127.6, header bottom 417.6). |

POST responses were intercepted locally. This verifies browser behavior through validation, retry and confirmation. Live delivery remains part of the human launch check.

### Accessibility-tree excerpts

These are selected roles and names from the mobile Playwright snapshots. Each route exposed `banner`, `main`, and `contentinfo`. `Main` navigation appears in the banner on menu expansion. `Footer` navigation stays available. `Quick actions` was exposed where the mobile action bar was present.

| Route | Main heading and nested landmarks or controls |
| --- | --- |
| `/` | Heading 1 “Steady Strides towards healthier communities.”. Heading 2 “Who We Are”, “Check your risk”, “Join us.”. Heading 3 and form “Stay connected”. |
| `/about/` | Heading 1 “About Steady Strides”. Heading 2 “Our Mission”, “Our Vision”, “Our Purpose”, “Who We Serve”, “Our Story” and “Our Team”. The last two depend on preview or approved content. |
| `/approach/` | Heading 1 “Our Approach”. Heading 2 “Focus areas”, “Upcoming programs and events”, and “Tools you can use today”. Required textbox “Email address” and button “Join the list” in the upcoming section. |
| `/why-it-matters/` | Heading 1 “The Need in Ohio”. Heading 2 “Health is shaped by everyday life”, “Who is hit hardest”, “The good news”, and “Sources”. |
| `/get-involved/` | Heading 1 “Get Involved”. Navigation “On this page”. Named forms “Volunteer” and “Partner with us”. Headings “Donate” and “Stay connected”. Required newsletter textbox “Email address”. |
| `/contact/` | Heading 1 “Contact Us”. Named form “Send us a message”. Heading 2 “Other ways to reach us”. |
| `/privacy/` | Heading 1 “Privacy”. Heading 2 “What we collect”, “How we use it”, “Where it goes”, “How we share it”, “Health details”, and “Your choices”. Form names are grouped under “What we collect” at level 3. |
| `/thanks/` | Heading 1 “Thanks. We got your form.”. The `form` query parameter selects a form-specific message when JavaScript runs. |
| `/404.html` | Heading 1 “We can't find that page.”. Links “Home”, “Get Involved”, and “Contact”. |

```yaml
open mobile menu:
  - button "Close" [expanded]
  - navigation "Main": Home, About, Our Approach, Why It Matters, Get Involved, Contact
contact error:
  - alert:
    - "Check these and try again:"
    - link "Enter your name." -> #contact-name
    - link "Enter your email address." -> #contact-email
    - link "Choose what you're interested in." -> #contact-interest
    - link "Write your message." -> #contact-message
form success headings [level=3]:
  newsletter: "You're on the list."
  volunteer: "Thanks for offering your time."
  partner: "Request sent."
  contact: "Message sent."
```

## P3-HUM-01 screen-reader script

Run every row on **NVDA + Firefox on Windows** and **VoiceOver + Safari on a physical iPhone**. Record the preview URL and revision, browser and AT versions, viewport or phone orientation, JavaScript state, and the words heard. Use a test preview with an approved test inbox and synthetic form values. The examples below describe what should be conveyed. Exact wording from the screen reader will vary.

### Controls and shared checks

1. **NVDA + Firefox.** Use `Ctrl+L` to open each route. Return to the page if focus is in browser chrome. Start at the top with `Ctrl+Home`. Use `Tab` and `Shift+Tab` for focus order and `Enter` to activate links or buttons. In browse mode, use `H` for headings, `D` for landmarks, `K` for links, and `F` for fields. `NVDA+F7` lists headings, links, and landmarks. Use `NVDA+Space` if needed to switch between browse mode and focus mode. Press `NVDA+Tab` to check where focus landed after each form result. [NVDA user guide](https://download.nvaccess.org/documentation/userGuide.html#BrowseMode)
2. **VoiceOver + Safari.** Enable VoiceOver in Settings → Accessibility → VoiceOver. Open each route in Safari. Swipe right or left through items and double-tap to activate. Rotate two fingers to select Headings, Landmarks, Links, or Form Controls in the rotor. Swipe down or up to move to the next or previous item in that category. Add the available categories in VoiceOver settings if needed. Use the onscreen keyboard for inputs, and swipe through the native picker options for selects. [Apple VoiceOver rotor guide](https://support.apple.com/en-gb/guide/iphone/iph3e2e3a6d/ios)
3. **Every page.** From the start, locate “Skip to main content” and activate it. Expect the main content and the H1 from the route table. Check the page title, one main landmark, meaningful link names, heading hierarchy and Footer navigation. NVDA users should also check backward focus. VoiceOver users should confirm the reading cursor lands at the destination and can continue into the page.
4. **Mobile menu.** Narrow Firefox until “Menu” appears. On both devices, activate it and expect an expanded button named “Close” and navigation named “Main”. Move into the links and confirm the current route is announced as current when it appears in Main navigation. In Firefox, press `Esc` from a menu link and expect focus on collapsed “Menu”, then reopen and Tab past the final link to check it closes. With VoiceOver, double-tap “Close”, then swipe right and confirm hidden links are absent. Reopen, choose About, and confirm the new page title and H1. If a preview notice appears, open and close the disclosure and check its expanded state. The production page omits the preview notice.
5. **Low vision.** With Firefox at 200% and 400% page zoom, Tab through the menu and Contact form. Scroll using the keyboard and verify the full control and its visible focus indication can be found without sideways page scrolling. Also verify Get Involved and Contact with JavaScript disabled at mobile width and 400% zoom. Check that the header clears the H1 after skip-link activation and clears fields and links as they receive focus. Record AUD-02-01 if this still fails. Repeat one pass with a Windows contrast theme. In iOS, enable Reduce Motion and confirm the Home decoration, menu, and success state appear without movement.

### Route walk-through

Use `H`/`D`/`K` in NVDA or the corresponding VoiceOver rotor for the steps below. Use normal sequential controls when moving between adjacent text, links and fields.

| Route | Actions and expected announcements |
| --- | --- |
| `/` | Find the H1 “Steady Strides towards healthier communities.”. Move through “Who We Are”, “Check your risk”, and “Join us.”. Verify the risk-test link has a meaningful name, reports its new-tab behavior, and is followed by the education disclaimer. Decorative paths stay silent. Locate the named “Stay connected” form and run the newsletter test. |
| `/about/` | Expect “About Steady Strides” and H2s “Our Mission”, “Our Vision”, “Our Purpose”, and “Who We Serve” in order. Read the four audience items as a list. If Story and Team are present, verify their headings, names, and meaningful photo alternatives. Activate “Partner with us” and verify Get Involved lands at the partner section. |
| `/approach/` | Expect “Our Approach”. Move to “Focus areas” and read the nested items. Under “Upcoming programs and events”, check for the named newsletter form and run its test when rendered. Record AUD-02-02 if only its controls are exposed. Under “Tools you can use today”, read both resource link names, the new-tab cues, and the health disclaimers. |
| `/why-it-matters/` | Expect “The Need in Ohio”. Navigate to “Health is shaped by everyday life”, “Who is hit hardest”, “The good news”, and “Sources”. For each available citation, activate it and verify the source and any return link announce a meaningful destination. Preview-only unsourced notices should be understandable where shown. |
| `/get-involved/` | Expect “Get Involved” and “On this page” navigation. Activate Volunteer, Partner with us, Donate, and Stay connected from it, returning to the jump list between checks. Each link should lead to the matching section. Check both named forms and the newsletter, recording AUD-02-02 if the last one lacks a form landmark. Run all three form tests. Check the Donate link or the visible coming-soon text, as applicable. |
| `/contact/` | Expect “Contact Us”, then the form “Send us a message”. While on Message, verify the instruction about medical details is announced. Run the contact test. Read “Other ways to reach us” and verify any live email or social links have descriptive names. |
| `/privacy/` | Expect “Privacy”. Navigate from “What we collect” through the nested descriptions for the four forms. Continue to “Health details” and “Your choices” when present. Confirm the updated date can be read in context. |
| `/thanks/` | Expect “Thanks. We got your form.” as H1 and working Home and Get Involved links. Load the query variants `?form=contact`, `?form=volunteer`, `?form=partner`, and `?form=newsletter` with JavaScript enabled. Expect the matching success message from the form table as the page H1. |
| `/404.html` | Expect “We can't find that page.”. Read the recovery text, then activate Home, Get Involved and Contact, returning to the test route between checks. Also load a fabricated missing route on the deployment and verify it presents the same recovery page. |

### Form runs

Perform the following on each instance in the table, using `Tab`/`Shift+Tab` in NVDA and sequential swipes or Form Controls on iPhone.

1. **Find and read the form.** Check the landmark or section name. Move through fields in order. Expect labels, required or optional state, and any hint or native select options. Check that Privacy opens the Privacy page, then return to a fresh form.
2. **Submit empty.** Activate the named submit button. Expect focus and an announcement at the error summary, “Check these and try again”, with a link for each missing required field. Activate one error link. Expect focus on the named field and its label, invalid state, and specific error. Navigate back and check another error link when there is one.
3. **Correct the errors.** Fill required fields with test data and enter `not-an-email` in the email field. Activate submit. Expect the summary and linked guidance to include an email example. Replace it with the test email address and verify invalid state clears as focus leaves the field. For the optional controls, enter and remove a value to confirm both paths work.
4. **Exercise failure and retry.** After loading the form and while valid test values are present, temporarily take the test browser or phone offline. Activate submit. Expect “Your form didn't send” and the retry guidance, with focus at the alert. Restore connectivity. Verify that the fields kept their values and activate submit again. Record whether the “Sending…” update was audible when the response was slow enough to hear.
5. **Verify success.** Expect focus and the specific confirmation heading listed below. Read the following confirmation text. Verify the successful form is gone from the focus order and later page controls remain reachable. In the JS-off Firefox pass, verify native required-field validation and the confirmation route after a valid submission. Record network or preview setup failures separately from announcement failures.

| Form and locations | Fields and safe test data | Submit, required errors, and expected success |
| --- | --- | --- |
| Newsletter on `/`, `/approach/` and `/get-involved/` | Email address, required. Use a designated test inbox. | “Join the list”. Empty expects “Enter your email address.”. Success “You're on the list.” |
| Volunteer on `/get-involved/#volunteer` | Name and Email required. Optional Phone, City or county, availability, and “What would you like to help with?”. Use Test Volunteer, the test email, and Weekdays if exercising the picker. | “Send volunteer form”. Empty expects Name and Email errors. Success “Thanks for offering your time.” |
| Partner on `/get-involved/#partner` | Your name, Email, Organization name, Type of organization, and City or county required. The collaboration message is optional. Use Test Partner, the test email, Example Organization, Clinic, and a test city. | “Send partner request”. Empty expects five field links. Success “Request sent.” |
| Contact on `/contact/#message` | Name, Email, “I'm interested in” and Message required. Organization optional. Use Test Contact, the test email, Programs, and `Accessibility test only`. | “Send message”. Empty expects four field links. Success “Message sent.” |

Record each run in `G3.md` with one row per route or form instance and platform. Include the action, expected result, actual words and focus location, pass/fail/blocked, and the related audit ID or evidence. Record the real-phone weak-signal Home check and owner sign-off as separate G3 evidence.
