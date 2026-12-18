const {
  builtPageFiles,
  builtPagePath,
  routeRequiresNoindex,
} = require('./scripts/check-dist.mjs');
const [{ resourceSizes }] = require('./budget.json');

const urls = builtPageFiles()
  .filter((file) => !file.startsWith('dev/'))
  .map(
    (file) =>
      `http://localhost${file === '404.html' ? '/404.html' : builtPagePath(file)}`,
  );
if (!urls.length) throw new Error('No live pages to audit in dist');

const resourceAssertions = Object.fromEntries(
  resourceSizes.map(({ resourceType, budget }) => [
    `resource-summary:${resourceType}:size`,
    ['error', { maxNumericValue: budget * 1000 }],
  ]),
);

const thresholds = {
  'categories:performance': ['error', { minScore: 0.95 }],
  'categories:accessibility': ['error', { minScore: 0.95 }],
  'categories:best-practices': ['error', { minScore: 0.95 }],
  'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
  'cumulative-layout-shift': ['error', { maxNumericValue: 0 }],
  ...resourceAssertions,
};
const indexable = urls
  .map((url) => new URL(url).pathname)
  .filter((path) => !routeRequiresNoindex(path));
const categories = ['performance', 'accessibility', 'best-practices'];
if (indexable.length) categories.push('seo');

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: urls,
      numberOfRuns: 1,
      settings: {
        formFactor: 'mobile',
        onlyCategories: categories,
      },
    },
    assert: indexable.length
      ? {
          assertMatrix: [
            {
              matchingUrlPattern: `^https?://[^/]+(?:${indexable.map(RegExp.escape).join('|')})$`,
              assertions: {
                ...thresholds,
                'categories:seo': ['error', { minScore: 0.95 }],
              },
            },
            { matchingUrlPattern: '.*', assertions: thresholds },
          ],
        }
      : { assertions: thresholds },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
};
