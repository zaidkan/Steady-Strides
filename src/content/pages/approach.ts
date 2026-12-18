import { owner } from '../helpers';
import type { ApproachContent } from '../types';

const h1 = owner('Our Approach');

// STUB
export const approach = {
  h1,
  seo: {
    title: h1,
    description: owner(
      "Diabetes is shaped by far more than a doctor's visit. Our whole-person approach brings education and support directly into the communities that need them most.",
    ),
  },
} satisfies Partial<ApproachContent>;
