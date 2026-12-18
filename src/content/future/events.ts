import { owner, pending } from '../helpers';
import type { EventItem, SeoEntry } from '../types';

const h1 = pending('Events');

// Disabled page (features.events). Same event shape as Approach #upcoming.
export const events = {
  h1,
  seo: {
    title: h1,
    description: pending(
      'Upcoming Steady Strides programs and events in Ohio communities.',
    ),
  } satisfies SeoEntry,
  // Owner fallback line (brief, Our Approach) shown while the list is empty.
  empty: owner(
    'Programs are coming soon. Sign up below to be the first to hear.',
  ),
  signupLabel: pending('Sign up for this event'),
  items: [] as EventItem[],
};
