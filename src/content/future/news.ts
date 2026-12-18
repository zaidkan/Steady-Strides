import { pending } from '../helpers';
import type { SeoEntry } from '../types';

export interface NewsPost {
  title: string;
  date: string; // ISO yyyy-mm-dd
  summary: string;
  url: string;
}

const h1 = pending('News');

// Disabled page (features.news). Becomes a content collection later (§2.10).
export const news = {
  h1,
  seo: {
    title: h1,
    description: pending('News and updates from Steady Strides in Ohio.'),
  } satisfies SeoEntry,
  empty: pending('No posts yet.'),
  posts: [] as NewsPost[],
};
