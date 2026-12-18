import { pending } from '../helpers';
import type { SeoEntry } from '../types';

export interface ReportItem {
  year: string;
  title: string;
  pdfUrl: string;
}

const h1 = pending('Reports and financials');

// Disabled page (features.reports). Empty state is the h1 only (§2.10).
export const reports = {
  h1,
  seo: {
    title: h1,
    description: pending(
      'Annual reports and financial information from Steady Strides.',
    ),
  } satisfies SeoEntry,
  items: [] as ReportItem[],
};
