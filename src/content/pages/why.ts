import { href } from '../../config/routes';
import { buildCitationIndex } from '../../lib/citations';
import { donateHref } from '../../lib/links';
import { owner, pending, ui } from '../helpers';
import type { ClaimEntry, WhyContent } from '../types';

const h1 = owner('The Need in Ohio');

// Design §3.5. Claim text is the owner's sentence, verbatim. Statuses are
// frozen; agents never mark a claim verified or rewrite its text (DN-02).
// replacementSuggestion is never rendered: it records plan §3's option.
const claims: ClaimEntry[] = [
  {
    id: 'appalachia-rates-mortality',
    text: owner(
      "Residents of Ohio's Appalachian counties experience diabetes rates well above the state and national average, and they are considerably more likely to die from diabetes than their suburban counterparts.",
    ),
    sourceIds: [
      'cdc-appalachia',
      'jom-endocrinologist',
      'ohio-u-diabetes-belt',
    ],
    status: 'needs-review',
  },
  {
    id: 'ohio-mortality-rank-18pct',
    text: owner(
      "Statewide, Ohio's diabetes mortality rate ranks among the worst in the nation and has risen roughly 18% over the past decade.",
    ),
    sourceIds: ['kff-diabetes-deaths', 'ahr-diabetes-oh'],
    status: 'blocked',
    replacementSuggestion:
      "Ohio's diabetes death rate is above the national average.",
  },
  {
    id: 'nine-of-ten-appalachia',
    text: owner(
      'Nine of the ten Ohio counties with the highest diabetes mortality are in Appalachia.',
    ),
    sourceIds: ['ohio-alliance-vinton'],
    status: 'blocked',
    replacementSuggestion:
      "Southeast (Appalachian) Ohio has the state's highest diabetes mortality, and Vinton County is #1 at 88.3 per 100k (2018–2022, OHIO Alliance for Population Health).",
  },
];

export const why = {
  h1,
  seo: {
    title: h1,
    description: pending(
      'Diabetes is not distributed equally across Ohio. See who is hit hardest, what shapes the risk, and how prevention helps.',
      'DN-24',
    ),
  },
  intro: owner('Diabetes is not distributed equally across Ohio.'),
  claims,
  // DN-22: no citation required.
  beyondAppalachia: owner(
    'These gaps are not limited to Appalachia. Underserved communities around Columbus and in Franklin County face many of the same barriers.',
  ),
  everydayLife: {
    heading: pending('Health Is Shaped by Everyday Life', 'DN-13'),
    body: owner(
      'For many Ohioans, the risk of developing diabetes, and the ability to manage it, depends on whether:',
    ),
    items: [
      owner('Fresh, affordable food is nearby'),
      owner('There is a safe place to be physically active'),
      owner(
        'Transportation, insurance, and a consistent primary care provider are within reach',
      ),
      owner(
        'Health information is understandable, trusted, and culturally relevant',
      ),
    ],
  },
  hitHardest: {
    heading: pending('Who Is Hit Hardest', 'DN-13'),
    items: [
      owner(
        'Residents of Appalachian and other underserved areas face limited access to primary care, specialists, and education programs.',
      ),
      owner(
        'Low-income residents face greater barriers to healthy food, medication, monitoring supplies, and consistent care.',
      ),
      owner(
        'Communities of color experience compounded risk from historic underinvestment, unequal access to care, and lower trust in systems that have not always served them well.',
      ),
    ],
  },
  goodNews: {
    heading: pending('The Good News', 'DN-13'),
    body: owner(
      'Type 2 diabetes can often be prevented or delayed, and complications can be reduced, through healthy eating, physical activity, early screening, medication adherence, and ongoing support. These changes work best when someone in the community teaches, models, and reinforces them. That is where Steady Strides comes in.',
    ),
  },
  callout: owner(
    'Steady Strides steps in where change is still most possible: before diabetes develops, and early enough to prevent serious complications.',
  ),
  nextSteps: [
    { label: owner('Get Involved'), href: href('involved') },
    { label: owner('Donate'), href: donateHref() },
  ],
  sourcesHeading: owner('Sources'),
} satisfies WhyContent;

// Built when the module loads, so a STRICT build reports every unverified
// claim ID before any page renders (V-STRICT, design §3.5).
export const whyCitations = buildCitationIndex(claims);

// Preview-only slot label while no claim is verified (OWNER-01).
export const whySlots = { sources: ui('Source list') };
