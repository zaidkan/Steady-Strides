import type { FlagId } from './types';

export const flags: Record<
  FlagId,
  {
    title: string;
    status: 'open' | 'owner' | 'resolved' | 'parked';
    affects: string[];
  }
> = {
  'OWNER-01': {
    title: 'Sources for the statistics',
    status: 'open',
    affects: ['src/content/pages/why.ts', 'src/content/sources.ts'],
  },
  'OWNER-02': {
    title: 'Contact email',
    status: 'open',
    affects: ['src/content/site.ts'],
  },
  'OWNER-03': {
    title: 'Phone and mailing address',
    status: 'open',
    affects: ['src/content/site.ts'],
  },
  'OWNER-04': {
    title: 'Social media links',
    status: 'open',
    affects: ['src/content/site.ts'],
  },
  'OWNER-05': {
    title: 'Domain name',
    status: 'parked',
    affects: ['Netlify settings', 'SITE_URL'],
  },
  'OWNER-06': {
    title: 'Founder story and optional photo',
    status: 'open',
    affects: ['src/content/pages/about.ts', 'src/assets/photos/index.ts'],
  },
  'OWNER-07': {
    title: 'Team',
    status: 'open',
    affects: ['src/content/pages/about.ts', 'src/assets/photos/index.ts'],
  },
  'OWNER-08': {
    title: 'Real photos',
    status: 'open',
    affects: ['src/assets/photos/'],
  },
  'OWNER-09': {
    title: 'Donation platform',
    status: 'open',
    affects: ['src/config/integrations.ts', 'src/config/features.ts'],
  },
  'OWNER-10': {
    title: 'IRS approval',
    status: 'open',
    affects: ['src/config/features.ts', 'src/content/site.ts'],
  },
  'OWNER-11': {
    title: 'Logo as vector files',
    status: 'open',
    affects: ['src/assets/brand/'],
  },
  'OWNER-12': {
    title: 'Upcoming programs and events',
    status: 'open',
    affects: ['src/content/pages/approach.ts'],
  },
  'OWNER-13': {
    title: 'Approve the copy we wrote',
    status: 'open',
    affects: [
      'src/content/pages/home.ts',
      'src/content/pages/approach.ts',
      'src/content/pages/involved.ts',
      'src/content/pages/why.ts',
    ],
  },
  'OWNER-14': {
    title: 'Approve the Privacy page',
    status: 'open',
    affects: ['src/content/pages/privacy.ts'],
  },
  'OWNER-15': {
    title: 'Volunteer and partner form questions and volunteer roles',
    status: 'open',
    affects: ['src/content/forms.ts', 'src/content/pages/involved.ts'],
  },
  'OWNER-16': {
    title: 'Email list tool',
    status: 'open',
    affects: ['src/config/integrations.ts'],
  },
  'OWNER-17': {
    title: 'Cost and insurance answers',
    status: 'open',
    affects: ['src/content/pages/home.ts', 'src/content/pages/approach.ts'],
  },
  'OWNER-18': {
    title: 'Netlify account and form notifications',
    status: 'open',
    affects: ['Netlify settings'],
  },
  'OWNER-19': {
    title: 'Analytics',
    status: 'open',
    affects: ['src/config/integrations.ts'],
  },
  'OWNER-20': {
    title: 'Spanish version',
    status: 'parked',
    affects: ['src/content/'],
  },
  'AGENT-01': {
    title: 'Unverified statistics on Why It Matters',
    status: 'open',
    affects: ['src/content/pages/why.ts', 'src/content/sources.ts'],
  },
  'AGENT-02': {
    title: 'Why It Matters paragraph refers back to unverified claims',
    status: 'open',
    affects: ['src/content/pages/why.ts'],
  },
  'AGENT-03': {
    title: 'Missing punctuation in the partner copy',
    status: 'open',
    affects: ['src/content/pages/involved.ts'],
  },
  'AGENT-04': {
    title: 'Mixed heading capitalization in the owner brief',
    status: 'open',
    affects: ['src/content/pages/'],
  },
  'AGENT-05': {
    title: 'Footer copyright year',
    status: 'resolved',
    affects: ['src/content/site.ts'],
  },
  'AGENT-06': {
    title: 'Gold text contrast on white',
    status: 'resolved',
    affects: ['src/styles/tokens.css', 'src/components/Button.astro'],
  },
  'AGENT-07': {
    title: 'Paraphrased Home subheadline in the plan',
    status: 'resolved',
    affects: ['src/content/pages/home.ts'],
  },
  'AGENT-08': {
    title: 'Opaque logo PNG with wide margins and a faint box',
    status: 'resolved',
    affects: [
      'src/assets/brand/',
      'src/components/Header.astro',
      'src/components/Footer.astro',
    ],
  },
  'AGENT-09': {
    title: 'Nonprofit structured data type',
    status: 'resolved',
    affects: ['src/lib/seo.ts'],
  },
  'AGENT-10': {
    title: 'Numbered approach focus areas',
    status: 'resolved',
    affects: ['src/pages/approach.astro'],
  },
  'AGENT-11': {
    title: 'Placement of the health disclaimer',
    status: 'resolved',
    affects: [
      'src/components/Footer.astro',
      'src/components/HealthAction.astro',
      'src/pages/approach.astro',
    ],
  },
  'AGENT-12': {
    title: 'CDC links require a manual check',
    status: 'open',
    affects: ['src/content/sources.ts', 'src/config/integrations.ts'],
  },
  'AGENT-13': {
    title: 'Draft copy needs owner approval',
    status: 'open',
    affects: [
      'src/content/pages/home.ts',
      'src/content/pages/approach.ts',
      'src/content/pages/involved.ts',
      'src/content/pages/why.ts',
    ],
  },
  'AGENT-14': {
    title: 'Privacy page draft',
    status: 'open',
    affects: ['src/content/pages/privacy.ts'],
  },
  'AGENT-15': {
    title: 'Donate button before online giving opens',
    status: 'open',
    affects: ['src/components/Header.astro', 'src/content/pages/involved.ts'],
  },
  'AGENT-16': {
    title: 'Visitors may enter medical details in the contact form',
    status: 'resolved',
    affects: ['src/content/forms.ts'],
  },
  'AGENT-17': {
    title: 'No upcoming programs yet',
    status: 'open',
    affects: ['src/content/pages/approach.ts'],
  },
  'AGENT-18': {
    title:
      'Hosting platform migration option (Netlify now; Cloudflare Pages + Formspree/Worker optional later)',
    status: 'parked',
    affects: ['netlify.toml', 'src/config/integrations.ts'],
  },
};

export function isOpen(id: FlagId): boolean {
  const flag = flags[id];
  if (!flag) throw new Error(`Unknown flag ID: ${id}`);
  return flag.status === 'open' || flag.status === 'owner';
}
