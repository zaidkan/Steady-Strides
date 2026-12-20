import type { APIRoute } from 'astro';
import { href } from '../config/routes';
import { about } from '../content/pages/about';
import { approach } from '../content/pages/approach';
import { home } from '../content/pages/home';
import { involved } from '../content/pages/involved';
import { site } from '../content/site';
import { SITE_URL } from '../lib/env';

const url = (path: string) => new URL(path, SITE_URL).href;

export const GET: APIRoute = () => {
  const focusList = approach.focusAreas
    .map((item) => `- **${item.title}**: ${item.body}`)
    .join('\n');
  const servedList = about.whoWeServe.items.map((i) => `- ${i}`).join('\n');

  const body = `# ${site.name} — Full Context for AI Search & Assistants

> ${site.seo.defaultDescription}

- **Organization:** ${site.name}
- **Location:** ${site.contact.location} (serving Columbus, Franklin County, Appalachian Ohio, and underserved communities statewide)
- **Tagline:** ${site.tagline}
- **Website:** ${url('/')}
- **Primary Topics & Keywords:** diabetes education Ohio, diabetes prevention Columbus, Appalachian Ohio health, community health nonprofit, prediabetes, type 1 and type 2 diabetes management, blood sugar nutrition and movement.

## Mission, Vision & Purpose
- **Mission:** ${about.mission.body}
- **Vision:** ${about.vision.body}
- **Purpose:** ${about.purpose.body}

## Who We Serve
${servedList}

## Three Core Pillars
${home.highlights.map((h) => `- **${h.title}**: ${h.body}`).join('\n')}

## Six Focus Areas (Our Approach)
${focusList}

## Immediate Tools & Actions for Ohio Residents
- **1-Minute Prediabetes Risk Test (CDC):** ${approach.tools.riskTest.href} — linked from [Home](${url(href('home'))}) and [Our Approach](${url(href('approach'))}). (${home.riskCheck.action.disclaimer})
- **CDC-Recognized Diabetes Prevention Program Locator:** ${approach.tools.dppLocator.href} — linked from [Our Approach](${url(href('approach'))}).

## How to Connect, Volunteer, or Partner
- **Volunteer in Ohio:** ${involved.volunteer.body} -> [Volunteer Form](${url(href('involved', 'volunteer'))})
- **Partner with Steady Strides (churches, clinics, schools, food pantries, community organizations):** ${involved.partner.body} -> [Partner Form](${url(href('involved', 'partner'))})
- **General & Program Questions:** [Contact Us](${url(href('contact'))})
- **Email Updates:** [Stay Connected](${url(href('involved', 'stay-connected'))})

## Educational Disclaimer
${site.footer.disclaimer}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
