import { owner, pending } from '../helpers';
import type { WhyContent } from '../types';

const h1 = owner('The Need in Ohio');

// STUB
export const why = {
  h1,
  seo: {
    title: h1,
    description: pending(
      'Diabetes is not distributed equally across Ohio. See who is hit hardest, what shapes the risk, and how prevention helps.',
      'DN-24',
    ),
  },
} satisfies Partial<WhyContent>;
