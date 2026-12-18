import { pending, ui } from '../helpers';
import type { PrivacyContent } from '../types';

const h1 = pending('Privacy', 'DN-19');

// STUB
export const privacy = {
  h1,
  seo: {
    title: h1,
    description: ui(
      'How Steady Strides handles the information you share through our forms.',
    ),
  },
} satisfies Partial<PrivacyContent>;
