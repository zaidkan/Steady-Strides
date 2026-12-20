import { pending, ui } from '../helpers';

const draft = (text: string) => pending(text, 'DN-19');

export const accessibility = {
  h1: ui('Accessibility statement'),
  seo: {
    title: ui('Accessibility statement'),
    description: ui('Read our web access goals and tell us if you have trouble using the Steady Strides site.'),
  },
  target: draft(
    'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA.',
  ),
  checks: {
    heading: ui('How we check the site'),
    body: draft(
      'We use Pa11y with axe in Chrome and check that people can move through pages with a keyboard. We use Atkinson Hyperlegible Next for body text and League Spartan for headings.',
    ),
  },
  feedback: {
    heading: ui('Report a barrier'),
    body: draft(
      'If something is hard to read or use, tell us which page you were on and what you were trying to do.',
    ),
    contact: ui('Contact us'),
  },
};
