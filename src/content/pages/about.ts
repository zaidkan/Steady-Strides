import { href } from '../../config/routes';
import { owner, ui } from '../helpers';
import type { AboutContent } from '../types';

const h1 = owner('About Steady Strides');
const mission = owner(
  'Steady Strides empowers underserved Ohio communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care.',
);

export const about = {
  h1,
  seo: { title: h1, description: mission, titleExact: true },
  mission: { heading: owner('Our Mission'), body: mission },
  vision: {
    heading: owner('Our Vision'),
    body: owner(
      'We envision Steady Strides as a trusted source of chronic disease education and preventive health resources for communities throughout Ohio, growing beyond diabetes to help close the health gaps facing underserved populations.',
    ),
  },
  purpose: {
    heading: owner('Our Purpose'),
    body: owner(
      'Steady Strides is organized exclusively for charitable and educational purposes. We promote health, wellness, and education among underserved populations in Ohio communities through outreach, health screenings, and disease prevention and management programs.',
    ),
  },
  whoWeServe: {
    heading: owner('Who We Serve'),
    items: [
      owner('Residents of Appalachian and other underserved areas of Ohio'),
      owner('Low-income residents and families'),
      owner(
        'Communities of color, especially those that are also rural or low-income',
      ),
      owner(
        'Underserved neighborhoods in and around Columbus and Franklin County',
      ),
    ],
  },
  storyHeading: owner('Our Story'),
  // OWNER-06: the owner's 2–4 sentences, added to the brief or approved().
  story: null,
  teamHeading: owner('Our Team'),
  // OWNER-07: founder(s) and board. Never copy the brief's placeholder text.
  team: [],
  nextSteps: [
    { label: owner('Partner with us'), href: href('involved', 'partner') },
    { label: owner('Why It Matters'), href: href('why') },
  ],
} satisfies AboutContent;

// Story card parts that AboutContent has no field for (design §2.2).
export const aboutStoryCard: {
  founder: { name: string; title: string } | null;
} = { founder: null };

// Labels for the preview-only ContentSlots (OWNER-06, OWNER-07).
export const aboutSlots = {
  storyText: ui('Story text'),
  founderLine: ui('Founder line'),
  storyPhoto: ui('Story photo'),
  teamCard: ui('Team member card'),
};
