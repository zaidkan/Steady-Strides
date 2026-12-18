import { ui } from '../helpers';
import type { NotFoundContent } from '../types';

const h1 = ui("We can't find that page.");

// STUB
export const notfound = {
  h1,
  seo: {
    title: h1,
    description: ui('The link may be old or mistyped. Try one of these:'),
  },
} satisfies Partial<NotFoundContent>;
