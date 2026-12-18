import { owner } from '../helpers';
import type { ContactContent } from '../types';

const h1 = owner('Contact Us');

// STUB
export const contact = {
  h1,
  seo: {
    title: h1,
    description: owner(
      "Questions, ideas, or want to bring Steady Strides to your community? We'd love to hear from you.",
    ),
  },
} satisfies Partial<ContactContent>;
