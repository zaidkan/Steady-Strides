---
inclusion: always
---

# Product: Steady Strides website

Steady Strides is a new Ohio nonprofit focused on diabetes prevention and management education in underserved communities (Appalachian Ohio, Columbus and Franklin County). Tagline from the logo: "Education. Prevention. Mobility."

## Goals, in priority order
1. Explain who Steady Strides is and why it matters.
2. Build trust. This matters most, because the org is new and has no track record.
3. Let people get in touch, volunteer, or partner.
4. Accept donations later (behind a feature flag).

## Visitors
| Visitor | Question they bring | Path |
|---|---|---|
| Resident | "Is this for me? Is it free? When is the next event near me?" | Home → Our Approach → Contact |
| Partner (church, clinic, food pantry, school) | "Are they legit? What would partnering involve?" | About → Get Involved#partner |
| Volunteer (often OSU students, health workers) | "What would I do? How much time?" | Get Involved#volunteer |
| Donor / funder (later) | "Who runs this? Where does money go? 501(c)(3)?" | About → Why It Matters → Donate |

Many residents use phones on slow rural connections and read at varied literacy levels. Fast, plain, and legible beat spectacle.

## Non-negotiable content rules
- **Owner copy is verbatim.** Copy from `docs/owner-content-brief.md` is wrapped in `owner()` in `src/content/**` and a test checks it against the brief. Never paraphrase, "tighten", or re-case owner copy. Typos and casing issues go to `DECISION NEEDED`.
- **Copy that isn't the owner's** (button labels, form messages, privacy text, 404 text, copy taken from planning.md) is wrapped in `ui()` or `pending()`. Every `pending()` string needs owner approval before launch. Once the owner approves it, it becomes `approved(text, 'DN-xx')`.
- **No statistic renders without a source link.** The live site leaves out any unproven statistic, and previews mark it "Unsourced claim · OWNER-01".
- **No invented numbers, testimonials, partner logos, team members, events, or photos of people we don't have rights to.**
- **No 501(c)(3), "tax-deductible", or EIN language** until `features.irsApproved` is true.
- **Health content is education, not advice.** The disclaimer appears in the footer of every page and next to every health action.
- **Voice:** a neighbor, not an institution. Talk about barriers and systems ("historic underinvestment"), never deficits in people. Rights-based, dignified, plain language, 6th–8th grade target for copy we write.

## Launch with flags
The org is brand new, so missing owner content is normal. Build every slot now. Previews show a dashed `ContentSlot` naming its flag, and the live site hides it. Production never fails on missing owner content. Every gap is tracked in `docs/flags-register.md` (OWNER-xx / AGENT-xx), and the code mirror is `src/content/flags.ts`. Never fill a gap with invented content.

## Escalation
On any ambiguity about brand, copy, medical content, or statistics: stop and return `DECISION NEEDED: <question>`. Never guess.

## Sources of truth (in order)
1. `docs/owner-content-brief.md`
2. `docs/planning.md`
3. `.kiro/specs/steady-strides-site/design.md` (execution contract; resolves conflicts in its §8)
