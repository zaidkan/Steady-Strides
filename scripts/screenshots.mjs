import { spawnSync } from 'node:child_process';
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, relative, resolve, sep } from 'node:path';
import { chromium } from '@playwright/test';

const pages = [
  { id: 'home', path: '/', owner: 'P2-PG-HOME' },
  { id: 'about', path: '/about/', owner: 'P2-PG-ABOUT' },
  { id: 'approach', path: '/approach/', owner: 'P2-PG-APPR' },
  { id: 'why', path: '/why-it-matters/', owner: 'P2-PG-WHY' },
  { id: 'involved', path: '/get-involved/', owner: 'P2-PG-INV' },
  { id: 'contact', path: '/contact/', owner: 'P2-PG-CON' },
  { id: 'privacy', path: '/privacy/', owner: 'P2-PG-LEGAL' },
  { id: 'thanks', path: '/thanks/', owner: 'P2-PG-LEGAL' },
  { id: '404', path: '/404', owner: 'P2-PG-LEGAL' },
];
const variants = [
  ...[320, 375, 768, 1024, 1440].map((width) => ({ id: String(width), width })),
  { id: '375-reduced-motion', width: 375, reducedMotion: 'reduce' },
  { id: '375-no-js', width: 375, javaScriptEnabled: false },
];
const reportDir = resolve(
  process.env.SCREENSHOT_DIR ?? 'test-results/screenshots',
);
const dist = resolve('dist');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};
const tapOwners = [
  ['header, [data-mobile-cta-bar]', 'P2-CMP-01'],
  ['footer', 'P2-CMP-02'],
  ['.health-action', 'P2-CMP-05'],
  ['form, .email-signup', 'P2-CMP-06'],
  ['.source-list, a[id^="cite-"]', 'P2-CMP-07'],
  ['.button', 'P2-CMP-03'],
  ['.skip-link', 'P2-DS-01'],
];
const motionOwners = new Map([
  ['src/components/PathSegment.astro', 'P2-PTH-01'],
  ['src/dev/fixtures/PathSegment.astro', 'P2-PTH-01'],
  ['src/components/Header.astro', 'P2-CMP-01'],
  ['src/components/Form.astro', 'P2-CMP-06'],
  ['src/components/Button.astro', 'P2-CMP-03'],
  ['src/components/HealthAction.astro', 'P2-CMP-05'],
  ['src/styles/base.css', 'P2-DS-01'],
]);

async function startServer() {
  const netlify = await readFile('netlify.toml', 'utf8');
  const policy = netlify.match(/Content-Security-Policy = "([^"]+)"/)?.[1];
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(
        new URL(request.url, 'http://localhost').pathname,
      );
      const file =
        pathname === '/404'
          ? resolve(dist, '404.html')
          : resolve(
              dist,
              `.${pathname.endsWith('/') ? pathname + 'index.html' : pathname}`,
            );
      if (!file.startsWith(dist + sep) || !(await stat(file)).isFile()) {
        response.writeHead(404).end();
        return;
      }
      response.setHeader(
        'Content-Type',
        mime[extname(file)] ?? 'application/octet-stream',
      );
      if (policy) response.setHeader('Content-Security-Policy', policy);
      response.writeHead(pathname === '/404' ? 404 : 200);
      createReadStream(file).pipe(response);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((ready, reject) =>
    server.once('error', reject).listen(0, '127.0.0.1', ready),
  );
  return { server, origin: `http://127.0.0.1:${server.address().port}` };
}

async function inventoryMotion() {
  const files = await readdir('src', { recursive: true, withFileTypes: true });
  const matches = [];
  for (const file of files) {
    if (
      !file.isFile() ||
      !/\.(astro|css|[cm]?[jt]sx?|html|svg)$/.test(file.name)
    )
      continue;
    const path = resolve(file.parentPath, file.name);
    const source = relative('.', path).split(sep).join('/');
    const lines = (await readFile(path, 'utf8')).split(/\r?\n/);
    lines.forEach((line, index) => {
      if (/animation|transition|@keyframes|scroll-behavior/.test(line)) {
        matches.push({
          source,
          line: index + 1,
          text: line.trim(),
          owner: motionOwners.get(source) ?? 'P2-INT-01',
          review: !motionOwners.has(source),
        });
      }
    });
  }
  return matches.sort(
    (a, b) => a.source.localeCompare(b.source) || a.line - b.line,
  );
}

async function auditTargets(page, routeOwner) {
  return page.evaluate(
    ({ owners, routeOwner }) => {
      const failures = [];
      const selector = [
        'a[href]',
        'button',
        'input:not([type="hidden"])',
        'select',
        'textarea',
        'summary',
        '[role="button"]',
        '[role="link"]',
      ].join(',');
      let scanned = 0;
      for (const element of document.querySelectorAll(selector)) {
        if (element.matches(':disabled, [aria-disabled="true"]')) continue;
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        if (
          !element.getClientRects().length ||
          !rect.width ||
          !rect.height ||
          style.visibility !== 'visible' ||
          style.clipPath !== 'none'
        )
          continue;
        scanned++;
        if (rect.width >= 44 && rect.height >= 44) continue;

        const owner =
          owners.find(([ancestor]) => element.closest(ancestor))?.[1] ??
          routeOwner;
        const label = (
          element.getAttribute('aria-label') ??
          element.labels?.[0]?.textContent ??
          element.textContent
        )
          ?.replace(/\s+/g, ' ')
          .trim();
        failures.push({
          owner,
          target:
            label ||
            element.getAttribute('name') ||
            element.tagName.toLowerCase(),
          element: element.tagName.toLowerCase(),
          href: element.getAttribute('href'),
          width: Number(rect.width.toFixed(1)),
          height: Number(rect.height.toFixed(1)),
          inline:
            element.matches('a') &&
            style.display === 'inline' &&
            Boolean(element.closest('p, sup, figcaption')),
        });
      }
      return { scanned, failures };
    },
    { owners: tapOwners, routeOwner },
  );
}

async function auditCta(page, route, width) {
  const expected =
    width < 768 && !['involved', 'contact', 'thanks'].includes(route.id);
  const bar = page.locator('[data-mobile-cta-bar] nav');
  const visible = await bar.isVisible();
  const links = visible ? await bar.locator('a').count() : 0;
  let fieldFocus = null;
  if (expected && visible) {
    const field = page
      .locator(
        'input:not([type="hidden"]):not(:disabled):visible, select:not(:disabled):visible, textarea:not(:disabled):visible',
      )
      .first();
    if (await field.count()) {
      await field.focus();
      const hidden = !(await bar.isVisible());
      await field.blur();
      fieldFocus = { hidden, restored: await bar.isVisible() };
    }
  }
  return {
    owner: 'P2-CMP-01',
    expected,
    visible,
    links,
    fieldFocus,
    pass:
      visible === expected &&
      (!visible || links === 2) &&
      (!fieldFocus || (fieldFocus.hidden && fieldFocus.restored)),
  };
}

async function capture(browser, origin, route, variant) {
  const context = await browser.newContext({
    viewport: { width: variant.width, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: variant.reducedMotion ?? 'no-preference',
    javaScriptEnabled: variant.javaScriptEnabled ?? true,
  });
  try {
    const page = await context.newPage();
    const requestFailures = new Set();
    await context.route('**/*', async (request) => {
      if (new URL(request.request().url()).origin === origin)
        await request.continue();
      else {
        requestFailures.add(`External request: ${request.request().url()}`);
        await request.abort();
      }
    });
    page.on('response', (response) => {
      if (
        response.status() >= 400 &&
        response.request().resourceType() !== 'document'
      ) {
        requestFailures.add(
          `HTTP ${response.status()}: ${new URL(response.url()).pathname}`,
        );
      }
    });
    const response = await page.goto(origin + route.path, {
      waitUntil: 'load',
    });
    const expectedStatus = route.id === '404' ? 404 : 200;
    if (response?.status() !== expectedStatus) {
      throw new Error(
        `${route.path} returned HTTP ${response?.status()}; expected ${expectedStatus}.`,
      );
    }
    const motion = await page.evaluate(async () => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const finite = document
        .getAnimations()
        .filter(
          (animation) =>
            animation.timeline === document.timeline &&
            Number.isFinite(animation.effect?.getComputedTiming().endTime),
        );
      const activeNames = document
        .getAnimations()
        .map(
          (animation) =>
            animation.animationName ??
            animation.transitionProperty ??
            animation.constructor.name,
        );
      for (const image of document.images) image.loading = 'eager';
      await Promise.allSettled([
        document.fonts.ready,
        ...Array.from(document.images, (image) => image.decode()),
        ...finite.map((animation) => animation.finished),
      ]);
      const nonzeroTransitions = reduced
        ? [...document.querySelectorAll('*')].filter((element) =>
            getComputedStyle(element)
              .transitionDuration.split(',')
              .some((value) => parseFloat(value) > 0),
          ).length
        : null;
      const paths = [...document.querySelectorAll('.path .strand')];
      return {
        reduced,
        activeNames,
        nonzeroTransitions,
        scrollBehavior: getComputedStyle(document.documentElement)
          .scrollBehavior,
        reducedPaths: reduced
          ? {
              count: paths.length,
              allDrawn: paths.every(
                (path) =>
                  parseFloat(getComputedStyle(path).strokeDashoffset) === 0,
              ),
            }
          : null,
      };
    });
    const screenshot = `${route.id}/${variant.id}.png`;
    await mkdir(resolve(reportDir, route.id), { recursive: true });
    await page.screenshot({
      path: resolve(reportDir, screenshot),
      fullPage: true,
    });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      previewNoticeHeight:
        document.querySelector('.preview-notice')?.getBoundingClientRect()
          .height ?? 0,
      headerTop:
        document.querySelector('header')?.getBoundingClientRect().top ?? null,
      mainTop:
        document.querySelector('main')?.getBoundingClientRect().top ?? null,
    }));
    const tapTargets = await auditTargets(page, route.owner);
    const cta = await auditCta(page, route, variant.width);
    console.log(
      `${route.path} ${variant.id}: ${screenshot} · ${tapTargets.failures.length}/${tapTargets.scanned} below 44px · CTA ${cta.pass ? 'OK' : 'FAIL'}`,
    );
    return {
      page: route.id,
      path: route.path,
      owner: route.owner,
      variant: variant.id,
      screenshot,
      status: expectedStatus,
      dimensions,
      tapTargets,
      cta,
      motion,
      requestFailures: [...requestFailures],
    };
  } finally {
    await context.close();
  }
}

const [selection] = process.argv.slice(2);
const selected =
  selection === '--all'
    ? pages
    : pages.filter(
        ({ path, id }) =>
          selection === path ||
          selection === id ||
          (selection?.replace(/\/$/, '') === path.replace(/\/$/, '') &&
            Boolean(selection)),
      );
if (process.argv.length !== 3 || selected.length === 0) {
  throw new Error(
    'Usage: node scripts/screenshots.mjs --all | <live route path or ID>',
  );
}
if (!existsSync(resolve(dist, 'index.html')))
  throw new Error('Run npm run build first.');

await mkdir(reportDir, { recursive: true });
const motion = await inventoryMotion();
await writeFile(
  resolve(reportDir, 'motion-inventory.txt'),
  motion
    .map(
      ({ source, line, text, owner }) =>
        `${source}:${line}: ${text} [${owner}]`,
    )
    .join('\n') + '\n',
);
const revision =
  process.env.SS_SCREENSHOT_REVISION ??
  (spawnSync('git', ['rev-parse', 'HEAD'], {
    encoding: 'utf8',
  }).stdout?.trim() ||
    null);
const { server, origin } = await startServer();
let browser;
try {
  browser = await chromium.launch({
    executablePath:
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  });
  const captures = [];
  for (const route of selected) {
    for (const variant of variants)
      captures.push(await capture(browser, origin, route, variant));
  }
  const report = {
    revision,
    browser: browser.version(),
    variants,
    motion,
    captures,
  };
  const filename =
    selection === '--all' ? 'audit.json' : `audit-${selected[0].id}.json`;
  await writeFile(
    resolve(reportDir, filename),
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    `Captured ${captures.length} screenshots. Motion inventory contains ${motion.length} matching source lines.`,
  );
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
