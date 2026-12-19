import { href } from '../../config/routes';
import { forms } from '../forms';
import { owner, ui } from '../helpers';
import { site } from '../site';
import type { ThanksContent } from '../types';

const h1 = ui('Thank you for reaching out.');
const body = ui(
  "We received your note and will reply by email soon. We're glad you connected with Steady Strides.",
);

export const thanks = {
  h1,
  body,
  seo: { title: h1, description: body },
  links: [
    { label: owner('Home'), href: href('home') },
    { label: site.cta.getInvolved, href: href('involved') },
  ],
} satisfies ThanksContent;

export const thanksMessages = {
  [forms.contact.name]: forms.contact.success,
  [forms.volunteer.name]: forms.volunteer.success,
  [forms.partner.name]: forms.partner.success,
  [forms.newsletter.name]: forms.newsletter.success,
};
