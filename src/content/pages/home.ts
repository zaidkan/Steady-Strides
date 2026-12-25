import { integrations } from '../../config/integrations';
import { href } from '../../config/routes';
import { owner, pending, ui } from '../helpers';
import type { HomeContent } from '../types';

const h1 = owner('Steady Strides towards healthier communities.');

export const home = {
  h1,
  seo: {
    title: owner('Steady Strides | Diabetes Prevention & Education in Ohio'),
    description: owner(
      'Steady Strides is an Ohio nonprofit bringing diabetes prevention and management education to underserved communities.',
    ),
    titleExact: true,
  },
  hero: {
    headline: h1,
    sub: owner(
      'Steady Strides brings diabetes prevention and management education directly to underserved communities across Ohio.',
    ),
    // DN-03: residents explore programs first; helpers go to Get Involved.
    primary: {
      label: ui('Explore programs'),
      href: href('approach'),
    },
    secondary: { label: owner('Get Involved'), href: href('involved') },
    image: 'homeHero',
  },
  whoWeAre: {
    heading: owner('Who We Are'),
    body: owner(
      'Steady Strides is an Ohio nonprofit that empowers underserved communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care. We meet people where they are, with practical, culturally respectful support they can use in everyday life.',
    ),
  },
  highlights: [
    {
      icon: 'education',
      title: owner('Education'),
      body: owner(
        'Clear, practical lessons on diabetes risk, blood sugar, nutrition, and movement.',
      ),
    },
    {
      icon: 'prevention',
      title: owner('Prevention'),
      body: owner(
        'Early screening and support to help people prevent or delay type 1 and 2 diabetic complications.',
      ),
    },
    {
      icon: 'mobility',
      title: owner('Mobility'),
      body: owner(
        'Connecting neighbors to care, resources, and the confidence to keep moving forward.',
      ),
    },
  ],
  callout: owner(
    'Diabetic complications can often be prevented or delayed. It starts with someone showing up in the community to teach, support, and encourage.',
  ),
  riskCheck: {
    heading: pending('Check Your Risk', 'DN-20'),
    body: pending(
      "Answer a few quick questions to learn your risk for prediabetes. It's free and takes about a minute.",
      'DN-20',
    ),
    action: {
      label: ui('Take the 1-minute risk test'),
      href: integrations.riskTest.url,
      provider: integrations.riskTest.provider,
      disclaimer: pending(
        "This isn't a diagnosis. Talk with your doctor about your results.",
        'DN-20',
      ),
    },
  },
  joinUs: {
    heading: pending('Join Us.', 'DN-13'),
    body: owner(
      'Whether you want to volunteer, partner, or support our work, there is a place for you.',
    ),
    cta: { label: owner('Get Involved'), href: href('involved') },
    links: [
      { label: owner('Volunteer'), href: href('involved', 'volunteer') },
      { label: owner('Partner with us'), href: href('involved', 'partner') },
    ],
    signup: {
      heading: pending('Stay Connected', 'DN-13'),
      body: owner('Get updates on programs and events.'),
    },
  },
} satisfies HomeContent;

// Labels for the preview-only photo slots (OWNER-08, design §9.3).
export const homeSlots = {
  heroPhoto: ui('Hero photo'),
  joinPhoto: ui('Join us photo'),
};
