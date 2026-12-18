import { owner } from '../helpers';
import type { AboutContent } from '../types';

const h1 = owner('About Steady Strides');

// STUB
export const about = {
  h1,
  seo: {
    title: h1,
    description: owner(
      'Steady Strides empowers underserved Ohio communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care.',
    ),
    titleExact: true,
  },
} satisfies Partial<AboutContent>;
