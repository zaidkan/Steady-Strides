# Steady Strides — Remaining Tasks & Launch Checklist

> Single source of truth for **what is still left to do**. Everything already built and verified (all 9 pages, 27 components, forms + honeypot, Privacy Policy overhaul, device-class optimizations, `llms.txt`/`llms-full.txt`, AI crawler `robots.txt`, Schema.org `NGO`, CSP headers, OFL fonts, and `pa11y`/Lighthouse 100/100/100) has been **removed** from this list.

---

## 1. Code Tasks We Can Do Right Now (No Owner Input Needed)

| ID | Task | Owner | Notes / Scope |
|---|---|---|---|
| **LEG-01** | Add `Strict-Transport-Security` (HSTS) header | **Developer (me/agents)** | Add `Strict-Transport-Security = "max-age=31536000; includeSubDomains"` to `netlify.toml` (only missing header from Gemini's security checklist). |
| **LEG-02** | Add 13+ age clause & hosting server-log note to Privacy | **Developer (me/agents)** | Update `src/content/pages/privacy.ts` (`DN-19` draft) to mention: (a) standard hosting logs (IP address, browser type), and (b) forms are for ages 13+ (or parent/guardian permission for youth volunteers — COPPA safeguard). |
| **LEG-03** | Add `/accessibility/` & `/terms/` pages + footer links | **Developer (me/agents)** | Create a concise Accessibility Statement (WCAG 2.1 AA target, tested tools, contact link/email to report barriers) and Terms of Use (educational-only disclaimer, IP notice, 13+ volunteer note), linked in the footer. |
| **LEG-04** | Run runtime dependency OSS license check | **Developer (me/agents)** | Confirm `astro`, `@astrojs/sitemap`, `sharp`, and `@fontsource-variable/*` are all permissive (MIT/Apache-2.0/OFL) with no GPL/AGPL copyleft licenses. |
| **CLN-01** | GitHub & private `.dev/` repo cleanup | **Developer (me/agents)** | Remove local worktree folders (`ajamal7/`, `BAGEL/`, `claude/`, `LXNK4386/`) from the repo root, prune stale `swarm/*` & `p*/*` branches, move `.swarm/`, `.kiro/`, `CLAUDE.md`, and internal `docs/` into private `.dev/` (excluded from GitHub), update CI to remove the old swarm ownership check, and add a professional root `README.md`. |
| **FIX-01** | Minor preview-notice CLS (`0.000113`) check | **Developer (me/agents)** | Only reproduces on throttled desktop **preview** builds (production is CLS 0); optional polish during cleanup. |

---

## 2. Owner / Admin Dashboard Tasks (Before Public Launch)

| ID | Task | Who Does It | Dependency / Note |
|---|---|---|---|
| **ADM-01** | Link GitHub repo to Netlify (or switch to Cloudflare Pages per `AGENT-18`) | **Owner / Admin** *(or You with account access)* | Sets up Deploy Previews and live URL (`DN-23`). Needed before live 8-form submission testing. |
| **ADM-02** | Accept **Netlify DPA** (Data Processing Addendum) in dashboard | **Owner / Admin** | Required in Netlify account settings before collecting live form submissions (Contact, Volunteer, Partner, Newsletter). |
| **ADM-03** | Configure form notification email inbox in Netlify | **Owner / Admin** | Needs real contact email (`OWNER-02` / `DN-04`). |
| **ADM-04** | Purchase `.org` domain & connect DNS (optional: Cloudflare Registrar) | **Owner / Admin** *(You can help configure DNS once bought)* | Currently parked (`OWNER-05` / `DN-05`). Site launches cleanly on the free Netlify subdomain if deferred. |
| **ADM-05** | Set up **CAN-SPAM** physical mailing address & 1-click unsubscribe | **Owner / Admin** | Configure inside Mailchimp/Buttondown (`DN-16`) **before** sending any newsletter broadcasts (P.O. Box or registered agent address works). |
| **ADM-06** | **Ohio Attorney General charitable registration** & IRS **501(c)(3) / EIN** | **Owner / Admin** | Required **before** turning on online donations (`features.donations = true`, `OWNER-10` / `DN-10`). |
| **ADM-07** | Choose donation platform (Zeffy / Givebutter / PayPal Giving Fund) | **Owner / Admin** | Gives the URL we plug into `src/config/integrations.ts` (`OWNER-09`). |
| **ADM-08** | Choose analytics tool (Cloudflare Web Analytics recommended) | **Owner / Admin** | Plugged in during `P3-CFG-01` (`DN-17`). |
| **ADM-09** | Human screen-reader pass (NVDA/VoiceOver) & final owner sign-off | **You + Owner** | Test script is ready in `.swarm/reports/P3-AUD-02.md` (`P3-HUM-01`). |
| **ADM-10** | Live 8-form test + Facebook/LinkedIn OG share debuggers | **You (after ADM-01 is live)** | Confirms forms hit Netlify dashboard and share cards render publicly (`DN-23`). |

---

## 3. Content Swaps Waiting on Owner Inputs (Plug In Anytime)

| Flag | What We Need From the Owner | Who Provides | Who Updates Code |
|---|---|---|---|
| `OWNER-01` (`DN-02`) | Verified sources for the 2 unverified Ohio statistics (or approve replacements) | **Owner** | **Developer (me/agents)** |
| `OWNER-02` (`DN-04`) | Official contact email address | **Owner** | **Developer (me/agents)** |
| `OWNER-03` | Optional phone number & mailing address | **Owner** | **Developer (me/agents)** |
| `OWNER-04` (`DN-09`) | Social media links | **Owner** | **Developer (me/agents)** |
| `OWNER-06` (`DN-06`) | Founder story (2–4 sentences) & photo | **Owner** | **Developer (me/agents)** |
| `OWNER-07` (`DN-06`) | Team names, titles, bios, & photos | **Owner** | **Developer (me/agents)** |
| `OWNER-08` (`DN-07`) | Real photos (with consent) or approval of the 12-photo shortlist | **Owner** | **Developer (me/agents)** |
| `OWNER-11` (`DN-01`) | Vector **SVG logo** (full, S-mark, reversed for navy) | **Owner** | **Developer (me/agents)** |
| `OWNER-12` | Real upcoming events (dates, places, signup links) | **Owner** | **Developer (me/agents)** |
| `DN-12 / 13 / 19 / 20 / 24` | Approve draft Privacy/Terms/Accessibility copy, heading case, and partner sentence punctuation | **Owner** | **Developer (me/agents)** |

---

## 4. What Else Is Left? (Overall Reality Check)

Aside from the items above, **the website itself is done**:
- All 9 live pages + 4 flagged future pages (switched off) are built.
- Functionality, forms, strict citation guard, device/iOS/iPad/desktop optimizations, SEO + `llms.txt`/`llms-full.txt` + AI crawler `robots.txt` are done.
- Visual design, S-curve path motion, Privacy overhaul, and the 5-skill UX/CRO/Impeccable polish pass are merged into `main`.
- Codebase audit & optimization (`PR #67`) reduced form JS by 43%.
