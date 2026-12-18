import { owner } from '../helpers';
import type { InvolvedContent } from '../types';

const h1 = owner('Get Involved');

// STUB
export const involved = {
  h1,
  seo: {
    title: h1,
    description: owner(
      'Healthier communities are built together. Here is how you can help.',
    ),
  },
} satisfies Partial<InvolvedContent>;
