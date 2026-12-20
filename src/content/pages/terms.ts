import { pending, ui } from '../helpers';

export const terms = {
  h1: ui('Terms of use'),
  seo: {
    title: ui('Terms of use'),
    description: ui('Read the rules for using this site, reusing our content, and signing up to volunteer.'),
  },
  education: ui('Health information'),
  ownership: {
    heading: ui('Who owns the content'),
    body: pending(
      'Steady Strides owns the original material it creates for this site. Photos, fonts, and other material from others may have their own rights and licenses. Ask us before reusing our material unless the law or a license already allows it.',
      'DN-19',
    ),
  },
};
