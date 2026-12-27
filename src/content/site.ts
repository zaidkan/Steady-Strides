import { owner, ui } from './helpers';

export const site = {
  name: 'Steady Strides',
  tagline: owner('Education. Prevention. Mobility.'),
  seo: {
    homeTitle: owner('Steady Strides | Diabetes Prevention & Education in Ohio'),
    defaultDescription: owner('Steady Strides is an Ohio nonprofit bringing diabetes prevention and management education to underserved communities.'),
    titleSuffix: ' | Steady Strides',
  },
  footer: {
    mission: owner('Empowering underserved Ohio communities to manage diabetes and prevent avoidable complications.'),
    legal: owner('All rights reserved. Steady Strides is a nonprofit organization based in Ohio.'),
    copyrightYear: new Date().getFullYear(),
    groups: {
      explore: ui('Explore'),
      updates: ui('Updates'),
      policies: ui('Policies'),
    },
  },
  disclaimer: owner('The information on this website is for education only and is not a substitute for professional medical advice, diagnosis, or treatment. Always talk with your doctor or another qualified health provider about your health.'),
  contact: {
    email: null as string | null,
    phone: null as string | null,
    location: owner('Columbus, Ohio'),
    mailingAddress: null as string | null,
    labels: {
      email: owner('Email'),
      phone: owner('Phone'),
      location: owner('Location'),
      social: owner('Social media'),
    },
  },
  socials: [] as {
    network: 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'x';
    url: string;
    label: string;
  }[],
  ein: null as string | null,
  donationNote: owner('Steady Strides is a 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent allowed by law.'),
  einLabel: owner('EIN:'),
  cta: {
    getInvolved: owner('Get Involved'),
    donate: owner('Donate'),
    contact: owner('Contact'),
  },
  a11y: {
    skipLink: ui('Skip to main content'),
    mainNav: ui('Main'),
    footerNav: ui('Footer'),
    quickActions: ui('Quick actions'),
    menu: ui('Menu'),
    close: ui('Close'),
    newTab: ui('(opens in a new tab)'),
    logoHome: ui('Steady Strides home'),
    onThisPage: ui('On this page'),
  },
} as const;
