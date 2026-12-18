import { integrations } from '../../config/integrations';
import { pending } from '../helpers';
import type { HealthActionContent, SeoEntry } from '../types';

export interface ResourceItem {
  title: string;
  url: string;
  kind: 'recipe' | 'handout' | 'link';
}

const h1 = pending('Resources');

// Disabled page (features.resources). Health-action copy matches Approach §2.3 (DN-20).
export const resources = {
  h1,
  seo: {
    title: h1,
    description: pending(
      'Free tools and handouts from Steady Strides to help you learn your diabetes risk and find support in Ohio.',
    ),
  } satisfies SeoEntry,
  tools: {
    riskTest: {
      label: pending('Take the 1-minute risk test', 'DN-20'),
      href: integrations.riskTest.url,
      provider: integrations.riskTest.provider,
      disclaimer: pending(
        "This isn't a diagnosis. Talk with your doctor about your results.",
        'DN-20',
      ),
    },
    dppLocator: {
      label: pending('Find a CDC-recognized program', 'DN-20'),
      href: integrations.dppLocator.url,
      provider: integrations.dppLocator.provider,
      description: pending(
        'The National Diabetes Prevention Program lists lifestyle change programs, including online options.',
        'DN-20',
      ),
      disclaimer: pending(
        'For education only. Ask your doctor if a program is right for you.',
        'DN-20',
      ),
    },
  } satisfies Record<string, HealthActionContent>,
  items: [] as ResourceItem[],
};
