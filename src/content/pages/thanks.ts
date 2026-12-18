import { ui } from '../helpers';
import type { ThanksContent } from '../types';

const h1 = ui('Thanks. We got your form.');

// STUB
export const thanks = {
  h1,
  seo: {
    title: h1,
    description: ui("We'll be in touch by email."),
  },
} satisfies Partial<ThanksContent>;
