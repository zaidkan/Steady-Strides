import { integrations } from '../../config/integrations';
import { href } from '../../config/routes';
import { owner, pending, ui } from '../helpers';
import type { ApproachContent, EventItem } from '../types';

const h1 = owner('Our Approach');
const intro = owner(
  "Diabetes is shaped by far more than a doctor's visit. Our whole-person approach brings education and support directly into the communities that need them most.",
);

export const approach = {
  h1,
  seo: { title: h1, description: intro },
  intro,
  focusAreasHeading: ui('Focus Areas'),
  // Unnumbered (§5 AV-13). Order as in the brief.
  focusAreas: [
    {
      icon: 'prevention-first',
      title: pending('Prevention-First Education', 'DN-13'),
      body: owner(
        'We help residents understand their risk, recognize prediabetes, and take early, achievable steps to prevent or delay diabetes.',
      ),
    },
    {
      icon: 'literacy',
      title: pending('Diabetes Management Literacy', 'DN-13'),
      body: owner(
        'We teach blood sugar monitoring, medication adherence, and how blood sugar control connects to long-term health.',
      ),
    },
    {
      icon: 'nutrition',
      title: pending('Nutrition and Physical Activity', 'DN-13'),
      body: owner(
        'We share practical, affordable ways to eat well and move more that fit the realities of each community.',
      ),
    },
    {
      icon: 'whole-health',
      title: pending('Whole-Health Support', 'DN-13'),
      body: owner(
        'We address complications and related conditions, mental and emotional well-being, and connection to screening, primary care, and community resources.',
      ),
    },
    {
      icon: 'community',
      title: pending('Community-Based Delivery', 'DN-13'),
      body: owner(
        'We meet people where they are, so no one has to travel to an urban specialty center to get help.',
      ),
    },
    {
      icon: 'culture',
      title: pending('Culturally Responsive Outreach', 'DN-13'),
      body: owner(
        'We build trust through local partnerships and respectful engagement with communities that have historically been underserved by the healthcare system.',
      ),
    },
  ],
  // signup: required by the type; the design omits its h3 on this page.
  upcoming: {
    heading: pending('Upcoming Programs and Events', 'DN-13'),
    empty: owner(
      'Programs are coming soon. Sign up below to be the first to hear.',
    ),
    signup: {
      heading: pending('Stay Connected', 'DN-13'),
      body: owner('Get updates on programs and events.'),
    },
  },
  // OWNER-12: the owner adds dates, places, and sign-up links here.
  events: [] as EventItem[],
  tools: {
    heading: pending('Tools You Can Use Today', 'DN-20'),
    riskTest: {
      label: ui('Take the 1-minute risk test'),
      href: integrations.riskTest.url,
      provider: integrations.riskTest.provider,
      disclaimer: pending(
        "This isn't a diagnosis. Talk with your doctor about your results.",
        'DN-20',
      ),
    },
    dppLocator: {
      label: ui('Find a CDC-recognized program'),
      href: integrations.dppLocator.url,
      provider: integrations.dppLocator.provider,
      description: pending(
        'The National Diabetes Prevention Program lists lifestyle change programs, including online options.',
        'DN-20',
      ),
      disclaimer: pending(
        'For education only. Ask your doctor if a program is right for you.',
        'DN-20',
      ),
    },
  },
  nextStepLead: ui('Want a program in your community?'),
  nextStep: {
    label: ui('Reach out to us'),
    href: `${href('contact')}?interest=programs`,
  },
} satisfies ApproachContent;

// Interface labels for the event list and preview-only photo slot.
export const approachLabels = {
  eventSignup: ui('Sign up for this event'),
  allEvents: ui('See all events'),
  heroPhoto: ui('Approach photo'),
};
