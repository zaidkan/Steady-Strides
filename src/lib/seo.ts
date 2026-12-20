import { logoFull } from '../assets/brand';
import { features } from '../config/features';
import { site } from '../content/site';
import { SITE_URL } from './env';

type Schema = Record<string, unknown>;

const CONTEXT = 'https://schema.org';
const absolute = (path: string) => new URL(path, SITE_URL).href;
const orgId = () => absolute('/#organization');
const websiteId = () => absolute('/#website');

/** Interim share image (P3-CNT-01 replaces the file, not the path). */
export const defaultOgImage = {
  path: '/og-default.png',
  width: 1200,
  height: 630,
  alt: `${site.name}. ${site.tagline}`,
} as const;

/** Global NGO schema (design §3.6). IRS fields only while `irsApproved`. */
export function ngoSchema(): Schema {
  const sameAs = site.socials.map((social) => social.url);
  return {
    '@context': CONTEXT,
    '@type': 'NGO',
    '@id': orgId(),
    name: site.name,
    url: absolute('/'),
    logo: absolute(logoFull.src),
    description: site.seo.defaultDescription,
    slogan: site.tagline,
    knowsAbout: [
      'diabetes education Ohio',
      'diabetes prevention Columbus',
      'Appalachian Ohio health',
      'community health nonprofit',
      'prediabetes',
      'type 1 and type 2 diabetes management',
      'blood sugar and nutrition education',
      'preventive health outreach and screenings',
    ],
    areaServed: [
      { '@type': 'State', name: 'Ohio' },
      { '@type': 'City', name: 'Columbus' },
      { '@type': 'AdministrativeArea', name: 'Franklin County, Ohio' },
      { '@type': 'Place', name: 'Appalachian Ohio' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Columbus',
      addressRegion: 'OH',
      addressCountry: 'US',
    },
    ...(site.contact.email && { email: site.contact.email }),
    ...(sameAs.length > 0 && { sameAs }),
    ...(features.irsApproved
      ? {
          nonprofitStatus: 'Nonprofit501c3',
          ...(site.ein && { taxID: site.ein }),
        }
      : {}),
  };
}

/** WebSite schema for Home. */
export function websiteSchema(): Schema {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': websiteId(),
    name: site.name,
    url: absolute('/'),
    publisher: { '@id': orgId() },
  };
}

/** Page schema (`WebPage`, `AboutPage`, `ContactPage`, …) tied to the site and org. */
export function pageSchema(type: string, extras: Schema = {}): Schema {
  return {
    '@context': CONTEXT,
    '@type': type,
    isPartOf: { '@id': websiteId() },
    publisher: { '@id': orgId() },
    ...extras,
  };
}

const AI_AND_SEARCH_AGENTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'Anthropic-AI',
  'PerplexityBot',
  'Applebot-Extended',
  'DuckAssistBot',
];

/** robots.txt body for the current context (design §3.6). */
export function robotsTxt(production: boolean): string {
  if (!production) return 'User-agent: *\nDisallow: /\n';
  const agentBlocks = AI_AND_SEARCH_AGENTS.map(
    (agent) => `User-agent: ${agent}\nAllow: /`,
  ).join('\n\n');
  return `${agentBlocks}\n\nUser-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap-index.xml')}\n# AI & LLM guide: ${absolute('/llms.txt')}\n`;
}
