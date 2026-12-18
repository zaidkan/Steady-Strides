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
  messageHeading: ui('Send us a message'),
  detailsHeading: ui('Other ways to reach us'),
} satisfies ContactContent;

// Labels for the preview-only detail slots (OWNER-03 mailing address).
export const contactSlots = { mailingAddress: ui('Mailing address') };
