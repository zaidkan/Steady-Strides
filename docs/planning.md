# Steady Strides website: planning phase

Status: draft for review · 2026-12-18

## 1. What the site has to do

The owner's four goals, in priority order:

1. Explain who Steady Strides is and why it matters.
2. Build trust. This matters most for a new org with no track record yet.
3. Let people get in touch, volunteer, or partner.
4. Accept donations later.

Who visits, and what each one needs:

| Visitor | What they want | Where they land |
|---|---|---|
| Resident (Appalachian Ohio, Franklin County) | "Is this for me? Is it free? When is the next event near me?" | Home → Our Approach → Contact |
| Potential partner (church, clinic, food pantry, school) | "Are they legit? What would partnering involve?" | About → Get Involved#partner |
| Volunteer (often OSU students or health workers) | "What would I do? How much time does it take?" | Get Involved#volunteer |
| Donor or funder (later) | "Who runs this? Where does the money go? Is it a 501(c)(3)?" | About → Why It Matters → Donate |

Design constraint that comes from the audience: many residents will be on phones, on slow rural connections, and reading at varied literacy levels. **Fast, plain, and legible matter more than spectacle.** Motion and visual assets should support that, never get in its way.

---

## 2. Benchmark analysis: what established nonprofits do well

I looked at five well-run organizations. Each was chosen because it is strong at one thing Steady Strides needs.

### charity: water (storytelling and transparency)
- **Borrow:** Every impact number comes with a short note explaining how it was counted. They link to a plain financials page and say early where the money goes. Copy is about people: "Behind every number is a name."
- **Borrow later:** A giving ladder tied to outcomes ("$40 can bring it to one person"). Use it once the programs have real costs, for example "$25 covers glucose test strips for one screening event."
- **Skip:** Rating seals (they need years of audits), live counters, the store, legacy giving.

### Mid-Ohio Food Collective, Columbus (local trust and audience split)
- **Borrow:** The hero leads with the person *getting* help ("Find food now"), not with the donor. Three header utility buttons (Find Food, Donate, Volunteer) separate the audiences without a complicated nav. Volunteer role cards say who each role is "Great for." Volunteer scheduling is handled off-site, so they didn't have to build a signup system. The footer carries a local address and EIN.
- **Borrow:** Reduced-motion and contrast support. We do this by respecting the visitor's OS settings rather than adding toggles.
- **Skip:** A 500-partner logo wall, the multi-tier nav, the 20-county locator.

### American Diabetes Association, diabetes.org (making health info approachable)
- **Borrow:** One primary CTA, "Take the 60-second risk test," with a secondary "Learn about prediabetes." Topic tiles use an icon, a short title, and a one-line description. The disclaimer ("This test isn't a diagnosis") sits *right next to* the action, not hidden in the footer. They link to the official National DPP locator instead of building their own.
- **Direct use for us:** Link to the CDC/ADA prediabetes risk test and the National DPP locator. That gives residents a real tool on day one, and we build nothing.
- **Skip:** The mega-menu, accounts, store, holiday fundraising modules.

### Partners In Health (portraying communities with dignity)
- **Borrow:** Candid, credited photos that show people *in context*, doing things, not posed or pitied. Copy frames people as having rights, not as needing rescue. Each program gets one photo and one outcome. The footer has a plain "501(c)(3) · EIN" line.
- **Direct use for us:** Write Who We Serve and Why It Matters in this voice. Talk about barriers and systems ("historic underinvestment"), not deficits in people.
- **Skip:** Stat walls, news feeds, the film.

### Remote Area Medical (Appalachian and rural outreach and events)
- **Borrow:** A two-button hero, one for getting help and one for giving help. Plain-language answers to "Do I need insurance? Is it free?" near the top. A persistent bottom CTA bar on mobile. The problem is named as *distance and isolation*, which fits Appalachian Ohio.
- **Borrow later, when events exist:** A simple event list (date, town, what to bring, free/no insurance needed).
- **Skip:** The full map and calendar system, crypto and stock giving, the press wall.

### Synthesis: what we take and what we add

| Pattern | Source | Where on our site |
|---|---|---|
| Hero speaks to the resident first, with a second action for supporters | MOFC, RAM | Home hero |
| One gold Donate button in the header only, not on every section | ADA | Global nav |
| Icon + title + one line per focus area | ADA | Home highlights, Our Approach |
| Disclaimer next to the health action | ADA | Approach page, risk-test link |
| Link out to official tools (risk test, DPP locator) instead of building them | ADA | Home, Approach |
| Every statistic gets a citation footnote | charity: water | Why It Matters |
| Dignified, candid imagery and rights-based language | PIH | Site-wide photo and copy guide |
| Volunteer roles with "Good fit if…" | MOFC | Get Involved |
| Off-site tools for scheduling, donations, and email | MOFC | Forms and integrations |
| Mobile bottom CTA bar | RAM | Mobile only |
| EIN and 501(c)(3) line in the footer (behind a flag) | PIH, MOFC | Footer |

**What we do that they don't:** Being small and local is the advantage. The big orgs can't say "we'll come to your church basement in Athens County." The site should feel like *a neighbor*, not an institution. That means a real founder story, real faces, and named Ohio places.

---

## 3. Content risk: statistics need verification before launch ⚠️

I spot-checked the stats in the Why It Matters copy. **Two of them could not be verified and may be wrong:**

| Claim in draft | What I found | Action |
|---|---|---|
| "Ohio's diabetes mortality rate ranks among the worst in the nation and has risen roughly 18% over the past decade" | KFF (2024 data): Ohio is 23.7 per 100k vs 21.7 US, above average but not near the worst. Older KFF figures may show a *decline*. America's Health Rankings puts Ohio's prevalence at 34th of 50. | **Owner must source or rewrite.** Safer: "Ohio's diabetes death rate is above the national average." |
| "Nine of the ten Ohio counties with the highest diabetes mortality are in Appalachia" | Not found anywhere. What *is* supported: Southeast (Appalachian) Ohio has the state's highest diabetes mortality, and Vinton County is #1 at 88.3 per 100k (2018–2022, OHIO Alliance for Population Health). | **Owner must source or replace** with the Vinton/Southeast Ohio fact. |
| Appalachian counties have higher diabetes rates | Supported. JAOA study: prevalence is significantly higher, and only 9 of 32 Appalachian counties have an endocrinologist. | Keep. Cite it, and consider adding the endocrinologist stat (it fits "no one has to travel to an urban specialty center"). |

For a new org, one wrong number found by a funder costs more trust than the whole site earns. Every stat ships with a footnote link, or it doesn't ship.

Candidate sources:
- https://cdc.gov/diabetes/health-equity/improving-health-appalachia.html
- https://news.ohio.edu/news/2024/03/revolutionizing-diabetes-care-ohio-universitys-impact-appalachian-diabetes-belt
- https://jom.osteopathic.org/abstract/disparities-in-endocrinologist-distribution-and-diabetes-outcomes-in-appalachian-and-non-appalachian-counties-of-ohio/
- https://www.kff.org/state-health-policy-data/state-indicator/diabetes-deaths-and-death-rates-per-100000/
- https://www.americashealthrankings.org/explore/measures/Diabetes/OH

---

## 4. Design direction (frontend-design skill, pass 1)

### Color (brand-locked, accessibility-checked)

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `navy` | `#0B2A5B` | Headings, body text, nav, footer bg, primary buttons | 14.0:1 on white ✅ |
| `gold` | `#C8962A` | Donate button fill (navy text), accents on navy, the path motif | **2.7:1 on white ❌ for text.** 5.2:1 with navy ✅ |
| `gold-ink` | `#8C6519` | The rare case where gold-colored *text* must sit on white | ~5.3:1 on white ✅ |
| `paper` | `#FFFFFF` | Main background | n/a |
| `mist` | `#F3F5F8` | Alternating section bg (cool, picks up the navy, not cream) | n/a |
| `ink-soft` | `#3D4F6E` | Secondary text and captions | ~8:1 on white ✅ |

**Rule:** Gold is never text on a white background. Use it for fills, strokes, and text on navy.

### Type
- **Display: League Spartan** (Google Fonts). It's a geometric sans that matches the logo wordmark, so the site and logo read as one system. Headlines are set in sentence case at bold weight. The logo keeps its all-caps; headings don't.
- **Body: Atkinson Hyperlegible Next.** The Braille Institute designed it for low-vision readers, with clearly distinct letterforms (Il1, 0O). We chose it because the audience includes older adults and people managing diabetes-related vision issues, not as a stylistic default.
- Scale: 18px base body (larger than usual, for the audience), ~1.6 line-height, 65–75 character measure, left-aligned throughout. Nothing centered except the short hero line on mobile.

### Signature element: "the path"
The logo is two strands, navy and gold, walking an S-curve together. **That's the one bold idea we spend on:**
- The two-strand curve becomes a thin SVG line that runs down the Home page and links the sections, like a walking path. The navy strand is Steady Strides and the gold strand is the community, moving side by side.
- **The one orchestrated motion moment:** on load, the hero path draws itself in (~1.2s). As you scroll, the path keeps drawing to each section. That's all the motion there is.
- `prefers-reduced-motion`: the path appears fully drawn, with no animation.
- Everything else stays still. Cards don't fade up, there are no hover parallax effects, and there are no counters ticking up. Motion is only for responses to user actions: menus opening, form confirmations, accordion expands.

### Layout concept: Home (mobile-first)

```
┌──────────────────────────────────────────────┐
│ [logo]   About Approach Why Involved Contact [Donate] │  ← sticky, slim
├──────────────────────────────────────────────┤
│ Steady Strides towards                        │ ╮ path draws in
│ healthier communities.                        │ │ from the right
│ Diabetes prevention and management education  │ │ beside the photo
│ brought to underserved communities in Ohio.   │ │
│ [Find a program / get in touch] [Get involved]│ │
│                       ┌─ real community photo ┐│ │
└───────────────────────┴───────────────────────┘ ╯
│ Who we are (2–3 sentences, left-aligned, narrow)│
│   ╰──path──╮                                    │
│ ┌Education┐ ┌Prevention┐ ┌Mobility┐  ← 3 tiles, icon+title+line
│        ╭───╯                                    │
│ ███ navy band: "Diabetic complications can often │
│     be prevented or delayed…"  (gold rule)      │
│   ╰──╮                                          │
│ Check your risk: 1-minute test (CDC/ADA, off-site)│ ← real utility day 1
│ [Take the risk test ↗]  "This isn't a diagnosis."│
│      ╰──╮                                       │
│ Join us: Volunteer · Partner · Stay connected   │
│ [email signup inline]                           │
├──────────────────────────────────────────────┤
│ footer: logo, mission line, links, socials,    │
│ disclaimer, © / EIN (flagged)                  │
└──────────────────────────────────────────────┘
 mobile: sticky bottom bar [Get involved] [Donate]
```

### Review against generic defaults
- *Would a generic nonprofit page put "100+ people served" stats in the hero?* Yes. **Cut.** We have no numbers yet, and inventing them damages trust.
- *Identical rounded cards with soft shadows for six focus areas?* Generic. **Revised:** Our Approach uses a two-column list with a small line icon and a gold left rule per item. It reads as a list, because it is one. No numbering (the items aren't a sequence).
- *Cream background with serif?* Not used. Mist is a cool blue-gray that comes from the navy.
- *ALL-CAPS eyebrow labels above every heading?* Not used. The only all-caps is the logo itself.
- *Fade-up on every section?* Not used. The path is the only ambient motion.

### Imagery guide
- Real photos of Steady Strides events and Ohio places (hills, small-town main streets, Columbus neighborhoods) when available. Until then, use a small set of carefully picked photos: candid people cooking, walking, talking. Never sad-poverty stock, glucose-meter close-ups, or fat-shaming "before" images.
- Every image gets alt text, and photos are credited.
- Image budget: hero ≤150 KB (AVIF/WebP), total page ≤1 MB on mobile.

---

## 5. Site architecture

### Live at launch
```
/                Home
/about           About (mission, vision, purpose, who we serve, story, team)
/approach        Our Approach (6 focus areas, upcoming programs, disclaimer)
/why-it-matters  The Need in Ohio (cited stats)
/get-involved    Volunteer · Partner · Donate · Stay connected
/contact         Contact form + details
/privacy         Privacy note (forms collect personal data)
/404
```

### Built but switched off (future pages)
Pages exist in the codebase but are **excluded from the build, nav, and sitemap** until turned on in one config file:

```ts
// src/config/features.ts
export const features = {
  resources: false,   // /resources: risk-quiz links, recipes, handouts
  news: false,        // /news: blog
  events: false,      // /events: calendar (Approach shows "coming soon" + signup)
  reports: false,     // /reports: annual report & financials
  donations: false,   // false → Donate button goes to /get-involved#donate "coming soon"
  irsApproved: false, // true → show 501(c)(3) language + EIN in footer & donate section
};
```
Turning off a page means it isn't generated at all, not just hidden, so it can't be indexed by accident.

---

## 6. Recommended stack (decision needed)

| Need | Recommendation | Why |
|---|---|---|
| Framework | **Astro** (static) | Very fast pages, close to zero JS, content collections fit a future blog and events, easy to exclude flagged pages from the build |
| Styling | Plain CSS with custom properties (tokens above) | Small site, no framework weight |
| Hosting | Netlify or Cloudflare Pages (free tier) | Free HTTPS, deploy previews to show the owner |
| Contact, volunteer, and partner forms | Netlify Forms or Formspree | No backend. Spam protection. Owner gets emails |
| Email signup | Mailchimp (free nonprofit tier) or Buttondown | Owner can run it without the dev |
| Donations (later) | **Zeffy** (0% platform fees) or Givebutter | Embed or link. Switched on by `features.donations` |
| Analytics | Plausible or Cloudflare Web Analytics | Privacy-respecting, no cookie banner needed |

---

## 7. Quality floor (non-negotiable)
- WCAG 2.2 AA: contrast (see the color table), visible focus rings (gold on navy, navy on white), skip link, semantic headings, form labels and errors.
- Plain language: aim for a 6th–8th grade reading level on resident-facing copy.
- Lighthouse ≥95 on mobile for performance, accessibility, and SEO. Works on a slow 3G throttle.
- SEO from the brief: title, meta description, Open Graph image (logo on navy), `NonprofitOrganization` JSON-LD, sitemap that excludes flagged pages.
- Health disclaimer in the footer and on the Approach page.

---

## 8. Needed from the owner (blocking items in bold)
- [ ] **Logo as SVG** (vector), plus a version of the mark alone for the favicon
- [ ] **Sources for every statistic** (see §3), or approval to use the verified replacements
- [ ] **Contact email** (ideally a domain email like hello@steadystrides.org)
- [ ] Domain name: owned already?
- [ ] Founder story (2–4 sentences) and team names, titles, bios, photos
- [ ] Any real photos from outreach so far
- [ ] Social links
- [ ] Donation platform choice (Zeffy / Givebutter / PayPal Giving Fund) and IRS status / EIN when confirmed
- [ ] Spanish version needed? (Some Columbus communities would benefit.) Recommend: not at launch, but structure the site for it

---

## 9. Proposed phases
1. **Planning** (this doc): owner review, stat verification, stack decision
2. **Design:** tokens, type, the path motif, Home and one inner page mockup → owner sign-off
3. **Build:** all 6 live pages, forms, flags, SEO, accessibility pass
4. **Content fill and QA:** real copy and photos, Lighthouse and screen-reader checks, owner preview link
5. **Launch:** domain, analytics, Search Console
6. **Later:** turn on donations, events, resources, news as they become real
