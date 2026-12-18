// Layer 4 of design §1.3: prove each disabled page is absent from dist,
// from every href, and from the sitemap. Enabled pages must be present.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { features } from '../src/config/features.ts';

export const pageFlags = ['resources', 'news', 'events', 'reports'];

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * @param {string} [directory]
 * @param {Record<string, boolean>} [state]
 * @returns {string[]}
 */
export function checkFlags(directory = 'dist', state = features) {
  const html = globSync('**/*.html', { cwd: directory });
  if (!html.length)
    throw new Error(`No HTML files in ${directory}. Run npm run build first.`);
  const pages = html.map((file) => ({
    file: file.replaceAll('\\', '/'),
    text: readFileSync(join(directory, file), 'utf8'),
  }));
  const sitemap = globSync('sitemap*.xml', { cwd: directory })
    .map((file) => readFileSync(join(directory, file), 'utf8'))
    .join('\n');
  const problems = [];

  for (const flag of pageFlags) {
    const path = `/${flag}/`;
    const page = join(directory, flag, 'index.html');
    const link = new RegExp(
      `href=["'](?:https?://[^/"']+)?/${escape(flag)}(?:[/?#"'])`,
    );
    const loc = new RegExp(`<loc>[^<]*/${escape(flag)}/[^<]*</loc>`);

    if (state[flag]) {
      if (!existsSync(page)) problems.push(`${path}: enabled but not built`);
      if (sitemap && !loc.test(sitemap))
        problems.push(`${path}: enabled but missing from the sitemap`);
      continue;
    }
    if (existsSync(page))
      problems.push(`${path}: disabled but built (${page})`);
    for (const { file, text } of pages) {
      if (link.test(text)) problems.push(`${file}: links to disabled ${path}`);
    }
    if (loc.test(sitemap)) problems.push(`sitemap: lists disabled ${path}`);
  }
  return problems;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    const problems = checkFlags(process.argv[2]);
    for (const problem of problems) console.error(problem);
    if (problems.length) process.exitCode = 1;
    else
      console.log(
        `Flags OK: ${pageFlags.map((flag) => `${flag}=${features[flag]}`).join(', ')}`,
      );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
