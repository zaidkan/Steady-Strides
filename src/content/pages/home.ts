import { owner } from '../helpers';
import type { HomeContent } from '../types';

const h1 = owner('Steady Strides towards healthier communities.');

// STUB
export const home = {
  h1,
  seo: {
    title: owner('Steady Strides | Diabetes Prevention & Education in Ohio'),
    description: owner(
      'Steady Strides is an Ohio nonprofit bringing diabetes prevention and management education to underserved communities.',
    ),
    titleExact: true,
  },
} satisfies Partial<HomeContent>;
