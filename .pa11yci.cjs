const { builtPageFiles, builtPagePath } = require('./scripts/check-dist.mjs');

module.exports = (async () => {
  const paths = builtPageFiles()
    .filter((file) => !file.startsWith('dev/'))
    .map((file) => (file === '404.html' ? '/404.html' : builtPagePath(file)));
  if (!paths.length) throw new Error('No live pages to audit in dist');

  const { preview } = await import('astro');
  const host = '127.0.0.1';
  const server = await preview({
    server: { host, port: 0 },
    logLevel: 'error',
  });

  return {
    defaults: {
      runners: ['axe'],
      standard: 'WCAG2AA',
      threshold: 0,
      concurrency: 1, // >1 races on Target.closeTarget with current Chrome
      // Same variable Lighthouse CI reads. Unset → Puppeteer's bundled Chrome.
      ...(process.env.CHROME_PATH && {
        chromeLaunchConfig: { executablePath: process.env.CHROME_PATH },
      }),
    },
    urls: paths.map((path) => `http://${host}:${server.port}${path}`),
  };
})();
