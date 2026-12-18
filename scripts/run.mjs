import { spawnSync } from 'node:child_process';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [name, ...args] = process.argv.slice(2);
const checks = {
  dist: { file: 'scripts/check-dist.mjs' },
  flags: { file: 'scripts/check-flags.mjs' },
  a11y: { file: '.pa11yci.cjs', bin: 'pa11y-ci', args: ['--config', '.pa11yci.cjs'] },
  links: {
    file: 'linkinator.config.json',
    bin: 'linkinator',
    args: ['dist', '--config', 'linkinator.config.json'],
  },
  lh: {
    file: 'lighthouserc.cjs',
    bin: 'lhci',
    package: '@lhci/cli',
    args: ['autorun', '--config=lighthouserc.cjs'],
  },
  ownership: { file: 'scripts/check-ownership.mjs' },
};

function run(file, commandArgs, env = process.env) {
  const result = spawnSync(process.execPath, [file, ...commandArgs], { env, stdio: 'inherit' });
  if (result.error) console.error(result.error.message);
  process.exitCode = result.status ?? 1;
}

function runBin(bin, commandArgs, packageName = bin, env) {
  const directory = resolve('node_modules', packageName);
  const manifest = JSON.parse(readFileSync(resolve(directory, 'package.json'), 'utf8'));
  const entry = typeof manifest.bin === 'string' ? manifest.bin : manifest.bin[bin];
  run(resolve(directory, entry), commandArgs, env);
}

if (name === 'build:strict') {
  runBin('astro', ['build', ...args], 'astro', { ...process.env, SS_STRICT: '1' });
} else if (name === 'html') {
  if (globSync('dist/**/*.html').length > 0) {
    runBin('html-validate', ['dist/**/*.html', ...args]);
  } else {
    console.log('html-validate: no HTML files in dist/');
  }
} else if (Object.hasOwn(checks, name)) {
  const check = checks[name];
  if (!existsSync(check.file)) {
    console.warn(`verify:${name}: missing ${check.file}`);
    process.exitCode = process.env.SS_REQUIRE_ALL_CHECKS === '1' ? 1 : 0;
  } else if (check.bin) {
    runBin(check.bin, [...check.args, ...args], check.package);
  } else {
    run(check.file, args);
  }
} else {
  console.error(`Unknown script: ${name ?? '(missing name)'}`);
  process.exitCode = 1;
}
