import { href } from '../../config/routes';
import { owner, pending, ui } from '../helpers';
import type { InvolvedContent } from '../types';

const h1 = owner('Get Involved');
const intro = owner(
  'Healthier communities are built together. Here is how you can help.',
);

export const involved = {
  h1,
  seo: { title: h1, description: intro },
  intro,
  volunteer: {
    heading: owner('Volunteer'),
    body: owner(
      'Share your time and skills at community events and education sessions.',
    ),
  },
  partner: {
    heading: pending('Partner with Us', 'DN-13'),
    // Owner sentence plus a colon before "let's"; awaits owner OK (DN-12).
    body: pending(
      "Churches, clinics, schools, food pantries, and community organizations: let's bring programs to your neighbors.",
      'DN-12',
    ),
  },
  donate: {
    heading: owner('Donate'),
    body: owner(
      'Your gift supports community education and outreach across Ohio.',
    ),
    comingSoon: pending(
      'Online giving is coming soon. Join our email list to hear when it opens.',
      'DN-20',
    ),
    signupLink: {
      label: ui('Join the email list'),
      href: href('involved', 'stay-connected'),
    },
  },
  stayConnected: {
    heading: pending('Stay Connected', 'DN-13'),
    body: owner('Get updates on programs and events.'),
  },
} satisfies InvolvedContent;

// Labels for the preview-only ContentSlots (design §9.3).
export const involvedSlots = {
  volunteerPhoto: ui('Volunteer photo'),
  volunteerRoles: ui('Volunteer roles'),
  partnerPhoto: ui('Partner photo'),
  donationPlatform: ui('Donation platform link'),
};
