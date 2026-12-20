# Steady Strides — Remaining Tasks & Launch Checklist

> Single source of truth for **what is still left to do**. Everything already built and verified (all 11 pages, 27 components, forms + honeypot, Privacy Policy overhaul, device-class optimizations, `llms.txt`/`llms-full.txt`, AI crawler `robots.txt`, Schema.org `NGO`, CSP headers, OFL fonts, and `pa11y`/Lighthouse 100/100/100) has been **removed** from this list.

---

## 1. Code Tasks We Can Do Right Now (No Owner Input Needed)

| ID | Task | Owner | Notes / Scope |
|---|---|---|---|
| **LEG-01** — Done | Add the HSTS header | **Developer (me/agents)** | Set `Strict-Transport-Security` to `max-age=31536000; includeSubDomains` in `netlify.toml`. |
| **LEG-02** — Done | Add server-log and age notes to Privacy | **Developer (me/agents)** | Added the plain-language DN-19 draft copy and linked both sections from the Privacy page index. |
| **LEG-03** — Done | Add Accessibility and Terms pages | **Developer (me/agents)** | Added footer links, production sitemap entries and metadata for `/accessibility/` and `/terms/`. Owner review remains in §3. |
| **LEG-04** — Done | Check direct runtime dependency licenses | **Developer (me/agents)** | Verified all five pinned packages. The [legal pass report](../.swarm/reports/LEGAL-PASS.md) records the license evidence and Sharp’s native LGPL components. |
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
- All 11 live pages + 4 flagged future pages (switched off) are built.
- Functionality, forms, strict citation guard, device/iOS/iPad/desktop optimizations, SEO + `llms.txt`/`llms-full.txt` + AI crawler `robots.txt` are done.
- Visual design, S-curve path motion, Privacy overhaul, and the 5-skill UX/CRO/Impeccable polish pass are merged into `main`.
- Codebase audit & optimization (`PR #67`) reduced form JS by 43%.
