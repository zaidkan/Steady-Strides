import { href } from '../../config/routes';
import { owner, ui } from '../helpers';
import type { ContactContent } from '../types';

const h1 = owner('Contact Us');
const intro = owner(
  "Questions, ideas, or want to bring Steady Strides to your community? We'd love to hear from you.",
);

export const contact = {
  h1,
  seo: { title: h1, description: intro },
  intro,
  messageHeading: ui('Send Us a Message'),
  detailsHeading: ui('Other Ways to Reach Us'),
  // Routes volunteers and partners to their own forms (Get Involved vs
  // Contact onboarding split); the select keeps every interest option.
  involvedHint: {
    text: ui('Want to volunteer or partner with us?'),
    link: { label: ui('Use the Get Involved forms'), href: href('involved') },
  },
} satisfies ContactContent;

// Labels for the preview-only detail slots (OWNER-03 mailing address).
export const contactSlots = { mailingAddress: ui('Mailing address') };
