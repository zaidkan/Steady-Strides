import { globSync, readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { load } from 'cheerio';
import postcss from 'postcss';
import { features } from '../src/config/features.ts';
import { SITE_URL } from '../src/lib/env.ts';

const site = new URL(SITE_URL);
const disabledPaths = ['resources', 'news', 'events', 'reports']
  .filter((flag) => !features[flag])
  .map((flag) => `/${flag}`);
const tidy = (text) => text.replace(/\s+/g, ' ').trim();
const pathKey = (path) => path.replace(/\/(?:index\.html)?$/, '') || '/';

export function builtPageFiles(directory = 'dist') {
  const files = globSync('**/*.html', { cwd: directory }).map((file) =>
    file.split(sep).join('/'),
  );
  if (!files.length)
    throw new Error(`No HTML files in ${directory}. Run npm run build first.`);
  return files.sort();
}

export function builtPagePath(file) {
  if (file === '404.html') return '/404';
  return `/${file.replace(/(^|\/)index\.html$/, '$1')}`;
}

export function routeRequiresNoindex(path) {
  return (
    process.env.CONTEXT !== 'production' ||
    ['/404', '/404.html', '/thanks'].includes(pathKey(path))
  );
}

function firstFocusable($) {
  const controls = $('body').find(
    'a[href], area[href], input, button, select, textarea, iframe, summary, audio[controls], video[controls], [contenteditable], [tabindex]',
  );
  const tabOrder = [];
  for (const node of controls.toArray()) {
    const control = $(node);
    const index = Number.parseInt(control.attr('tabindex'), 10) || 0;
    if (index < 0 || control.is('[disabled], input[type="hidden"]')) continue;
    if (control.closest('[hidden], [inert], template, noscript').length)
      continue;
    if (control.is('[contenteditable="false"]:not([tabindex])')) continue;
    if (
      control
        .closest('[style]')
        .toArray()
        .some((parent) =>
          /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\b/i.test(
            $(parent).attr('style'),
          ),
        )
    )
      continue;
    tabOrder.push({ node, priority: index > 0 ? index : Infinity });
  }
  return $(tabOrder.sort((a, b) => a.priority - b.priority)[0]?.node);
}

function checkCss(css, report) {
  try {
    postcss.parse(css).walkDecls((declaration) => {
      const property = declaration.prop.toLowerCase();
      if (
        property === 'text-transform' &&
        /\buppercase\b/i.test(declaration.value)
      )
        report('AV-11 uppercase text transform');
      if (property === 'box-shadow') report('AV-02 box-shadow');
      if (/(?:linear|radial|conic)-gradient\s*\(/i.test(declaration.value))
        report('AV-03 gradient');
    });
  } catch (error) {
    report(`Invalid CSS: ${error.reason ?? error.message}`);
  }
}

function bodyText(body) {
  const copy = body.clone();
  copy
    .find(
      'address, article, aside, blockquote, br, dd, div, dl, dt, figcaption, footer, h1, h2, h3, h4, h5, h6, header, li, main, nav, p, section, td, th',
    )
    .before(' ')
    .after(' ');
  return tidy(copy.text());
}

function checkCopy($, path, report) {
  for (const eyebrow of $('[class*="eyebrow"]').toArray()) {
    const text = tidy($(eyebrow).text());
    if (/\p{Lu}/u.test(text) && !/\p{Ll}/u.test(text))
      report(`AV-11 uppercase eyebrow: ${text}`);
  }

  for (const node of $(
    'a, button, [role="button"], input[type="submit"], input[type="button"], input[type="reset"]',
  ).toArray()) {
    const control = $(node);
    const visible = control.clone();
    visible.find('svg, .visually-hidden, [hidden]').remove();
    const labels = [
      control.attr('aria-label'),
      control.attr('value'),
      visible.text(),
    ]
      .filter(Boolean)
      .map(tidy);
    if (control.is('input[type="submit"]:not([value])')) labels.push('Submit');
    if (labels.some((label) => /[→↗»›]/.test(label)))
      report('AV-14 text arrow in an action label');
    if (
      labels.some((label) =>
        /^(?:submit|click here|read more|learn more)[.!]?$/i.test(label),
      )
    )
      report('AV-15 generic action label');
  }

  const allCopy = bodyText($('body'));
  if (
    !features.irsApproved &&
    /(?:501\s*\(c\)\s*\(3\)|\btax[-\s]deductible\b|\bEIN\b)/i.test(allCopy)
  )
    report('AV-28 IRS status or EIN text while irsApproved is off');
  for (const [, year] of allCopy.matchAll(/©\s*(\d{4})/g)) {
    if (Number(year) !== new Date().getFullYear())
      report(`AV-20 stale copyright year: ${year}`);
  }

  const copy = $('body').clone();
  copy
    .find(
      'script, style, template, noscript, svg, [hidden], .content-slot, .preview-notice',
    )
    .remove();
  copy.find('sup').each((_, node) => {
    const citation = $(node);
    if (
      citation.find('a[href^="#source-"]').length &&
      /^\[\s*\d+(?:\s*,\s*\d+)*\s*\]$/.test(tidy(citation.text()))
    )
      citation.remove();
  });
  const sequenceFree = copy.clone();
  sequenceFree.find('ol').remove();
  if (
    /\b0[1-9]\b/.test(
      bodyText(sequenceFree).replace(/\b(?:OWNER|AGENT)-\d+\b/g, ''),
    )
  )
    report('AV-13 decorative leading-zero numbering');

  let text = bodyText(copy);
  if (path === '/approach/')
    text = text.replace(
      'Programs are coming soon. Sign up below to be the first to hear.',
      '',
    );
  if (path === '/get-involved/')
    text = text.replace(
      'Online giving is coming soon. Join our email list to hear when it opens.',
      '',
    );
  const placeholder =
    /\[|\b(?:lorem|TBD|TODO|coming soon)\b|\bXX-|Name\]/i.exec(text);
  if (placeholder) report(`AV-16 placeholder text: ${placeholder[0]}`);
}

function checkPage($, file, pages, titles, report) {
  const path = builtPagePath(file);
  const name = tidy($('head title').text());
  const description = tidy(
    $('head meta[name="description"]').attr('content') ?? '',
  );
  const canonical = $('head link[rel="canonical"]').attr('href') ?? '';
  if ($('h1').length !== 1) report(`Expected one h1, found ${$('h1').length}`);
  if ($('head title').length !== 1 || !name)
    report('Missing or multiple titles');
  else if (titles.has(name))
    report(`Duplicate title shared with ${titles.get(name)}: ${name}`);
  else titles.set(name, file);
  if (!description || description.length > 160)
    report('Meta description must contain 1–160 characters');
  if (
    $('head link[rel="canonical"]').length !== 1 ||
    !/^https?:\/\//i.test(canonical) ||
    !URL.canParse(canonical)
  )
    report('Missing or invalid canonical URL');
  if ($('html').attr('lang') !== 'en') report('Expected html lang="en"');
  const robots = $('head meta[name="robots" i]')
    .toArray()
    .flatMap((node) =>
      ($(node).attr('content') ?? '').toLowerCase().split(/[\s,]+/),
    );
  if (routeRequiresNoindex(path)) {
    if (!robots.includes('noindex')) report('Expected robots noindex');
  } else if (robots.includes('noindex') || robots.includes('none')) {
    report('Indexable production page has a blocking robots directive');
  }
  if (!firstFocusable($).is('a.skip-link[href="#main"]'))
    report('First focusable element must be the skip link to #main');
  if (
    process.env.CONTEXT === 'production' &&
    $('.content-slot, .preview-notice, .unsourced').length
  )
    report('Preview-only markup in a production build');
  if (/^astro$/i.test(name)) report('AV-10 default Astro title');
  if (
    $('video[autoplay], dialog, [class~="carousel"], [class~="swiper"]').length
  )
    report('AV-07 prohibited autoplay, modal, or carousel');

  for (const node of $('iframe[src], script[src]').toArray()) {
    const src = $(node).attr('src');
    if (URL.canParse(src, site) && new URL(src, site).origin !== site.origin)
      report(`AV-08 third-party iframe or script: ${src}`);
  }
  $('style').each((_, node) => checkCss($(node).text(), report));
  $('[style]').each((_, node) =>
    checkCss(`*{${$(node).attr('style')}}`, report),
  );
  checkCopy($, path, report);

  for (const node of $('a[href], area[href]').toArray()) {
    const href = $(node).attr('href');
    if (!URL.canParse(href, new URL(path, site))) {
      report(`Invalid link: ${href}`);
      continue;
    }
    const target = new URL(href, new URL(path, site));
    if (target.origin !== site.origin) continue;
    const targetPath = pathKey(target.pathname);
    if (
      disabledPaths.some(
        (disabled) =>
          targetPath === disabled || targetPath.startsWith(`${disabled}/`),
      )
    ) {
      report(`Link to disabled route: ${href}`);
      continue;
    }
    if (!target.hash) continue;
    try {
      const id = decodeURIComponent(target.hash.slice(1));
      if (!pages.get(targetPath)?.has(id))
        report(`AV-29 missing anchor: ${href}`);
    } catch {
      report(`AV-29 invalid anchor encoding: ${href}`);
    }
  }
}

export function checkDist(directory = 'dist') {
  const files = builtPageFiles(directory);
  const documents = files.map((file) => ({
    file,
    $: load(readFileSync(join(directory, file), 'utf8')),
  }));
  const pages = new Map(
    documents.flatMap(({ file, $ }) => {
      const ids = new Set(
        $('[id]')
          .map((_, node) => $(node).attr('id'))
          .get(),
      );
      return [
        [pathKey(builtPagePath(file)), ids],
        [`/${file}`, ids],
      ];
    }),
  );
  const titles = new Map();
  const problems = new Set();

  for (const { file, $ } of documents) {
    checkPage($, file, pages, titles, (problem) =>
      problems.add(`${file}: ${problem}`),
    );
  }
  for (const file of globSync('**/*.css', { cwd: directory })) {
    checkCss(readFileSync(join(directory, file), 'utf8'), (problem) =>
      problems.add(`${file}: ${problem}`),
    );
  }
  return { count: files.length, problems: [...problems] };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    const { count, problems } = checkDist(process.argv[2]);
    for (const problem of problems) console.error(problem);
    if (problems.length) process.exitCode = 1;
    else console.log(`Checked ${count} HTML pages and built CSS.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
