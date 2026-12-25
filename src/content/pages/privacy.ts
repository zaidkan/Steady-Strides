import { integrations } from '../../config/integrations';
import { href } from '../../config/routes';
import { forms } from '../forms';
import { pending, ui } from '../helpers';
import { site } from '../site';
import type { PrivacyContent } from '../types';

const draft = (text: string) => pending(text, 'DN-19');
const providerNames = {
  netlify: 'Netlify',
  mailchimp: 'Mailchimp',
  buttondown: 'Buttondown',
};
const formHost = providerNames[integrations.forms.provider];
const emailHost = providerNames[integrations.email.provider];
const email = site.contact.email?.trim();

export const privacy = {
  h1: draft('Privacy'),
  seo: {
    title: ui('Privacy'),
    description: ui(
      'How Steady Strides handles the information you share through our forms.',
    ),
  },
  collection: {
    heading: draft('What We Collect'),
    body: draft('Our forms ask for these details.'),
  },
  serverLogs: {
    heading: draft('Server Logs'),
    body: draft(
      'Our web host may log your IP address and browser type. This helps keep the site running.',
    ),
  },
  age: {
    heading: draft('Who Can Use Our Forms'),
    body: draft(
      'You must be 13 or older to use our forms. If you are 13 to 17, get a parent or guardian’s permission before you sign up to volunteer. If you are under 13, ask a parent or guardian to contact us for you.',
    ),
  },
  use: {
    heading: draft('How We Use It'),
    body: draft(
      'Our team uses these details to reply and to plan work with volunteers and partners. We send news if you sign up.',
    ),
  },
  storage: {
    heading: draft('Where It Goes'),
    body: draft(
      `Your contact, volunteer, and partner forms go to ${formHost}. Your email sign-up goes to ${emailHost}.`,
    ),
  },
  sharing: {
    heading: draft('How We Share It'),
    body: draft(
      "We don't sell your data. We share it only with the services listed here. We don't use ad cookies.",
    ),
  },
  healthInformation: draft(
    "Don't send medical details through our forms. We're not a medical provider.",
  ),
  analytics: draft('We count site visits and do this without cookies.'),
  choices: {
    heading: draft('Your Choices'),
    body: draft('You can ask us to delete your data.'),
  },
  updated: '2026-12-18',
} satisfies PrivacyContent;

export const privacyForms = [
  { label: draft('Contact Form'), fields: forms.contact.fields },
  { label: draft('Form to Volunteer'), fields: forms.volunteer.fields },
  { label: draft('Partner Form'), fields: forms.partner.fields },
  { label: draft('Email Sign-Up'), fields: forms.newsletter.fields },
];

export const privacyLabels = {
  health: draft('Health Details'),
  analytics: draft('Site Visits'),
  updated: draft('Last updated on'),
};

export const privacyContact = email
  ? { label: draft('Email us'), href: `mailto:${email}` }
  : { label: draft('Use the contact form'), href: href('contact') };
