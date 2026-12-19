# Steady Strides: flags register

Status: v1 · 2026-12-18 · Kept by the Integrator (SOL-1). Agents propose changes through `.swarm/requests/`.

Steady Strides is a brand-new nonprofit, so the site won't launch with everything final. We build it as close to the owner's doc as we can, and anything we can't finish yet gets a **flag**. A flag means one of two things: we need something from the owner, or we found a problem the owner should know about. This file is the one list of every flag.

## How flags work
- Every flag has an ID: `OWNER-xx` (we need something from the owner) or `AGENT-xx` (something the agents found).
- Wherever a flag affects the site, there's a **slot**: a reserved spot in the layout where the content will go. The page is designed with the slot in place.
- **On preview links** (what you and the owner review), each empty slot shows a dashed box that says what goes there, for example *"Photo needed · OWNER-08 · Hero photo, people walking together in an Ohio town"*. A bar at the top of the preview lists every open flag.
- **On the live site**, an empty slot is hidden, and the page closes up around it with no broken boxes and no "[Name]" text. When the owner sends the content, it goes into the slot that's already built.
- In code, the flags live in `src/content/flags.ts`. A test checks that this file, this register, and every slot on the site all list the same flag IDs, so nothing gets lost.
- When a flag is resolved, the Integrator marks it ☑ here with the date and the decision.

Status key: ☐ open · ◐ owner working on it · ☑ resolved · ⏸ parked for later (on purpose)

---

## Part A: Owner items (things only the owner can give us)

| ID | What we need | Why | What the site does until then | Where it goes | Status |
|---|---|---|---|---|---|
| **OWNER-01** | **Sources for the statistics** on Why It Matters: a link proving each number, or OK to use the corrected numbers we suggest | Two of the three numbers look wrong (see AGENT-01). One wrong number found by a funder costs a lot of trust. | Preview: each sentence shows a red "Unsourced claim" marker. **Live: unproven sentences are left out**, and the rest of the page reads normally. | `why.ts`, `sources.ts` | ☐ |
| **OWNER-02** | **Contact email** (ideally `hello@` on the domain) | Footer, Contact page, and form-error messages show it. Form notifications are sent to it. | Email lines are hidden. Forms still work, and submissions are saved in Netlify. | `site.ts` | ☐ |
| OWNER-03 | Phone and mailing address (both optional) | Contact page | Hidden. Location shows "Columbus, Ohio". | `site.ts` | ☐ |
| **OWNER-04** | **Social media links** | Footer icons, Contact page | Hidden | `site.ts` | ☐ |
| OWNER-05 | **Domain name** (do they own one?) | The real web address | ⏸ **Parked for later.** The site works on the free Netlify address (e.g. `steady-strides.netlify.app`). Switching later is a settings change plus one redirect, with no rebuild. | Netlify settings, `SITE_URL` | ⏸ |
| **OWNER-06** | **Founder story** (2–4 sentences on why they started Steady Strides), plus an optional founder photo | The most powerful trust piece on a nonprofit site (owner's own note) | **The story card is fully built** on About (`#our-story`), with a text area, founder name, and photo spot. Preview: dashed placeholder inside the card. Live: the section is hidden until the story arrives. | `about.ts`, photo slot `aboutStory` | ☐ |
| **OWNER-07** | **Team**: name, title, 1–2 sentence bio, headshot for each founder or board member | Funders and partners check who runs the org | **Team cards and grid are fully built** on About (`#our-team`). Preview: 3 dashed sample cards. Live: hidden until at least one person is added. | `about.ts`, photo slots `team/*` | ☐ |
| **OWNER-08** | **Real photos** (with permission from anyone recognizable), or approval of our shortlist | The site should look like a neighbor, not stock | **Every photo slot is built** (table below). Preview: dashed box with the subject and shape. Live: the layout uses the path artwork instead and shows no empty boxes. | `src/assets/photos/` | ☐ |
| **OWNER-09** | **Donation platform** (Zeffy, Givebutter, or PayPal Giving Fund) | Donate button needs somewhere to go | The Donate button goes to Get Involved, which says online giving is coming soon and offers the email list. | `integrations.ts`, `features.ts` | ☐ |
| **OWNER-10** | **IRS 501(c)(3) approval and EIN** | Legal: we can't say "tax-deductible" until it's real | No 501(c)(3), tax-deductible, or EIN text anywhere. Turning on one switch adds it to the footer and Donate section. | `features.ts`, `site.ts` | ☐ |
| OWNER-11 | **Logo as vector files** (SVG): full logo, S-mark only, and a white/gold version for dark backgrounds | The PNG has a solid white background (AGENT-08) | Header uses a cleaned-up crop of the PNG. Footer shows "Steady Strides" as text. Share image and favicon are made from the PNG. | `src/assets/brand/` | ☐ |
| OWNER-12 | **Upcoming programs and events** (date, town, place, what to bring, sign-up link) | Residents ask "when is the next one near me?" | The owner's own line shows: "Programs are coming soon. Sign up below to be the first to hear." It's followed by the email signup. **The event list is already built** and fills in when events are added. | `approach.ts` | ☐ |
| **OWNER-13** | **Approve the copy we wrote** that isn't in the owner doc: the Home "Check your risk" block, the short health notes next to the risk-test and program links, the Donate "coming soon" line, and the Why It Matters search description | We never invent owner copy silently. Every non-owner sentence is marked. | Shows as written. Listed in the preview bar as "needs owner OK". | `home.ts`, `approach.ts`, `involved.ts`, `why.ts` | ☐ |
| **OWNER-14** | **Approve the Privacy page**, and say who handles "please delete my info" requests | The forms collect names and emails | Our plain-language draft shows. | `privacy.ts` | ☐ |
| OWNER-15 | **Volunteer and partner form questions**, and volunteer roles with "Good fit if…" notes | The owner doc only gives the contact form's fields | Short forms with our suggested questions (name, email, city/county, availability, and so on). No role cards yet. | `forms.ts`, `involved.ts` | ☐ |
| OWNER-16 | **Email list tool**: Mailchimp or Buttondown | Where newsletter signups go | Signups are saved in Netlify, and the owner can export them as a spreadsheet later. | `integrations.ts` | ☐ |
| OWNER-17 | **"Is it free? Do I need insurance?"** answers | Residents' first questions | No FAQ. Nothing on the site mentions cost or insurance. | `home.ts`/`approach.ts` (future) | ☐ |
| OWNER-18 | **Netlify account**: who owns it, and which inbox gets form notifications | Forms and hosting | Runs on the dispatcher's Netlify account. Moves to the owner before launch. | Netlify settings | ☐ |
| OWNER-19 | **Analytics**: Cloudflare Web Analytics (free) or Plausible (paid) | Visitor counts without cookies | None until chosen. Our default pick is Cloudflare. | `integrations.ts` | ☐ |
| OWNER-20 | **Spanish version?** | Some Columbus communities would benefit | ⏸ Not at launch. All text is kept in one place, so it can be translated later. | `src/content/` | ⏸ |

### Photo slots (OWNER-08)
Every slot below is built into its page layout. Preview shows the dashed box, and the live site hides it until a photo arrives.
| Slot | Page and position | Shape | What would fit (examples, not requirements) |
|---|---|---|---|
| `homeHero` | Home, beside the headline (below it on phones) | 3:2 landscape | People walking, cooking, or talking at a community event in an Ohio town |
| `homeJoin` | Home, "Join us" section | 4:3 | Volunteers setting up or talking with neighbors |
| `aboutStory` | About, inside the founder story card | 1:1 square | The founder, in a real setting (not a studio headshot) |
| `team/<name>` | About, one per team card | 1:1 square | Friendly headshot, plain background is fine |
| `approachHero` | Our Approach, beside the intro | 3:2 | An education session: a table, handouts, people engaged |
| `involvedVolunteer` | Get Involved, Volunteer section | 4:3 | Volunteers at an event |
| `involvedPartner` | Get Involved, Partner section | 4:3 | A partner place: church hall, food pantry, clinic, school |
Never: sad-poverty stock, finger-prick or glucose-meter close-ups, "before" bodies, AI-generated people. Every photo needs a credit and a short description (alt text).

---

## Part B: Agent findings (problems we found in the docs)

These came up while we were planning. Some need an owner answer. Others we've already handled and are listed here so nobody is surprised later.

| ID | What we found | What we did | Needs owner? | Status |
|---|---|---|---|---|
| **AGENT-01** | **Two statistics on Why It Matters look wrong.** (1) "Ohio's diabetes mortality rate ranks among the worst in the nation and has risen roughly 18%": the data we found shows Ohio is above average, not near the worst, and older figures may even show a decline. (2) "Nine of the ten Ohio counties with the highest diabetes mortality are in Appalachia": we couldn't find this anywhere. (3) The first sentence (higher rates in Appalachian counties) is supported, but the "more likely to die than suburban counterparts" part needs a source. | All three sentences are kept word-for-word and marked unsourced. Previews show the marker. The live site leaves them out until they're proven. Our suggested fixes: "Ohio's diabetes death rate is above the national average" (KFF), and "Southeast Ohio has the state's highest diabetes death rate, and Vinton County ranks first" (OHIO Alliance for Population Health). | Yes, OWNER-01 | ☐ |
| AGENT-02 | If all three statistics stay unproven, the next paragraph, "These gaps are not limited to Appalachia…", follows a heading with nothing before it to refer to | Acceptable for now. Fixing OWNER-01 fixes it. | With OWNER-01 | ☐ |
| AGENT-03 | **Typo in owner copy:** "Churches, clinics, schools, food pantries, and community organizations let's bring programs to your neighbors." It's missing a colon or dash before "let's". | Shown exactly as written. Suggested fix: "…community organizations: let's bring programs to your neighbors." | Yes, OK the fix | ☐ |
| AGENT-04 | **Mixed heading capitals** in the owner doc: "Who We Are" and "Get Involved" use Title Case, but "Who is hit hardest" uses sentence case. | Shown exactly as written. We can make them consistent if the owner agrees. | Yes, pick a style | ☐ |
| AGENT-05 | The footer says "© 2026", which goes stale every January | The year updates automatically. The rest of the line is word-for-word. | No (tell the owner) | ☑ |
| AGENT-06 | The owner doc says gold is for "secondary buttons", but **gold text on white is hard to read** (fails accessibility contrast: 2.67:1, and 4.5:1 is needed) | Gold is used for the Donate button, lines, and accents, and as text only on navy. Secondary buttons are navy outline. Looks the same in spirit and stays readable. | No (tell the owner) | ☑ |
| AGENT-07 | Our planning doc paraphrased the Home subheadline | We use the owner's exact wording. | No | ☑ |
| AGENT-08 | **The logo PNG has a solid white background** (no transparency), lots of empty margin, and a faint gray box behind the S-mark. It can't go on the navy footer or a navy share image. | Cleaned-up crop for the header. Text name in the footer for now. | Yes, OWNER-11 | ☐ |
| AGENT-09 | The "NonprofitOrganization" search data type in our plan doesn't exist in schema.org (Google's standard) | We use the real type, "NGO". 501(c)(3) status is added only after IRS approval. | No | ☑ |
| AGENT-10 | The owner doc lists the six focus areas as 1–6, but they aren't steps in order | Shown as a list with icons, without numbers. | No | ☑ |
| AGENT-11 | The owner doc puts the health disclaimer "in the footer *or* on the Approach page" | We do both, plus a short note next to every health link (the risk test and program finder). | No | ☑ |
| AGENT-12 | The CDC website blocks automated checks, so our link checker can't confirm CDC links | CDC links are checked by hand in a browser before launch. | No | ☐ |
| AGENT-13 | The plan's "Check your risk" block on Home, the short health notes, and the Donate "coming soon" line **aren't in the owner doc** | Built and marked "needs owner OK". | Yes, OWNER-13 | ☐ |
| AGENT-14 | The forms collect names and emails, so a privacy page is needed, but the owner doc has none | We wrote a plain-language draft that makes no legal promises. | Yes, OWNER-14 | ☐ |
| AGENT-15 | A gold Donate button everywhere that leads to "coming soon" can look unfinished | Kept (the plan's decision). The page is honest and offers the email list right away. | Optional: hide Donate until donations are live? | ☐ |
| AGENT-16 | People may type medical details into the contact form, and Steady Strides isn't a medical provider | A note under the message box: "Please don't include medical details." | No | ☑ |
| AGENT-17 | The "Upcoming programs" section has no events yet | The owner's own fallback line shows, with the email signup. | With OWNER-12 | ☐ |
| AGENT-18 | Hosting is wired for Netlify (easy preview + built-in forms), while Cloudflare Pages offers unlimited static bandwidth for a growing org | Keep Netlify for testing/previews now; swap headers (`netlify.toml` -> `_headers`) and form adapter (Formspree/Worker) when buying the domain if desired. | Parked (switch on request) | ⏸ |

---

## Part C: What's built now vs. what changes later (quick view)

| Area | Built now, complete | Waiting on |
|---|---|---|
| All 6 pages + Privacy + 404, owner text word-for-word | ✅ | — |
| Navigation, footer, health disclaimer | ✅ | Logo files (OWNER-11), socials (OWNER-04), email (OWNER-02) |
| Contact, volunteer, partner, and email forms | ✅ working, saved in Netlify | Notification inbox (OWNER-18), final questions (OWNER-15), list tool (OWNER-16) |
| Founder story card | ✅ built, hidden live | Story + photo (OWNER-06) |
| Team cards | ✅ built, hidden live | Names, bios, photos (OWNER-07) |
| Photo spots (7) | ✅ built, hidden live | Photos (OWNER-08) |
| Event list | ✅ built, shows the owner's "coming soon" line | Events (OWNER-12) |
| Why It Matters statistics + sources list | ✅ built, unproven sentences hidden live | Sources (OWNER-01) |
| Donate | ✅ "coming soon" + email list | Platform (OWNER-09), IRS/EIN (OWNER-10) |
| Web address | ✅ free Netlify address | Domain (OWNER-05, parked) |
| Future pages (Resources, News, Events, Reports) | ✅ built, switched off | Owner content when ready |
