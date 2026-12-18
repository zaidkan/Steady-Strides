import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkFlags, pageFlags } from '../scripts/check-flags.mjs';

type PageFlag = 'resources' | 'news' | 'events' | 'reports';
const off = {
  resources: false,
  news: false,
  events: false,
  reports: false,
  donations: false,
  irsApproved: false,
};

async function routesWith(on: Partial<Record<PageFlag, boolean>>) {
  vi.resetModules();
  vi.doMock('../src/config/features', () => ({
    features: { ...off, ...on },
  }));
  return import('../src/config/routes');
}

afterEach(() => {
  vi.doUnmock('../src/config/features');
  vi.resetModules();
});

describe.each(pageFlags as PageFlag[])('flag %s', (flag) => {
  const path = `/${flag}/`;

  it('is fully hidden while off', async () => {
    const routes = await routesWith({});
    expect(routes.isEnabled(flag)).toBe(false);
    expect(() => routes.href(flag)).toThrow(
      `Route "${flag}" is disabled by features.${flag}`,
    );
    expect(routes.footerRoutes.map((route) => route.id)).not.toContain(flag);
    expect(routes.navRoutes.map((route) => route.id)).not.toContain(flag);
    expect(routes.sitemapFilter(`https://example.org${path}`)).toBe(false);
  });

  it('appears in the footer and sitemap when on', async () => {
    const routes = await routesWith({ [flag]: true });
    expect(routes.isEnabled(flag)).toBe(true);
    expect(routes.href(flag)).toBe(path);
    expect(routes.footerRoutes.map((route) => route.id)).toContain(flag);
    expect(routes.sitemapFilter(`https://example.org${path}`)).toBe(true);
    const others = pageFlags.filter((other) => other !== flag) as PageFlag[];
    for (const other of others) expect(routes.isEnabled(other)).toBe(false);
  });
});

it('keeps live pages independent of the page flags', async () => {
  const routes = await routesWith({});
  expect(routes.navRoutes.map((route) => route.id)).toEqual([
    'home',
    'about',
    'approach',
    'why',
    'involved',
    'contact',
  ]);
  expect(routes.sitemapFilter('https://example.org/about/')).toBe(true);
  expect(routes.sitemapFilter('https://example.org/thanks/')).toBe(false);
});

describe('check-flags dist scan', () => {
  let dir = '';
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  function site(files: Record<string, string>) {
    dir = mkdtempSync(join(tmpdir(), 'ss-flags-'));
    for (const [file, text] of Object.entries(files)) {
      mkdirSync(join(dir, file, '..'), { recursive: true });
      writeFileSync(join(dir, file), text);
    }
    return dir;
  }

  it('passes a clean build with every flag off', () => {
    site({
      'index.html': '<a href="/about/">About</a>',
      'sitemap-0.xml': '<loc>https://example.org/about/</loc>',
    });
    expect(checkFlags(dir, off)).toEqual([]);
  });

  it('reports a built page, a stray link, and a sitemap entry', () => {
    site({
      'index.html': '<a href="/events/#next">Events</a>',
      'news/index.html': '<h1>News</h1>',
      'sitemap-0.xml': '<loc>https://example.org/reports/</loc>',
    });
    expect(checkFlags(dir, off)).toEqual([
      expect.stringContaining('/news/: disabled but built'),
      'index.html: links to disabled /events/',
      'sitemap: lists disabled /reports/',
    ]);
  });

  it('requires an enabled page to be built and listed', () => {
    site({ 'index.html': '', 'sitemap-0.xml': '' });
    expect(checkFlags(dir, { ...off, news: true })).toEqual([
      '/news/: enabled but not built',
    ]);
  });
});
