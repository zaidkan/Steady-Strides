import { execFileSync } from 'node:child_process';
import { posix } from 'node:path';
import { parseArgs } from 'node:util';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

function ownershipGlobs(tasks, taskId) {
  const lines = tasks.split(/\r?\n/);
  const heading = lines.findIndex((line) => line.startsWith(`### ${taskId} `));
  if (heading !== -1) {
    for (const line of lines.slice(heading + 1)) {
      if (line.startsWith('#')) break;
      if (line.startsWith('- **Owns:**')) return backtickedPaths(line);
    }
  }

  // The P2 page passes share a table, with ownership in its third cell.
  const row = lines.find((line) => line.startsWith(`| **${taskId}** |`));
  return row ? backtickedPaths(row.split('|')[3]) : [];
}

function backtickedPaths(text) {
  return [...text.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
}

function checkOwnership() {
  const branch = process.env.GITHUB_HEAD_REF || git('branch', '--show-current').trim();
  if (branch.startsWith('swarm/')) {
    console.log(`Ownership exempt for integration branch ${branch}.`);
    return;
  }

  const task = /^p(\d)\/(p\1-[a-z0-9]+-[0-9a-z]+)(?:-f\d+)?$/.exec(branch);
  if (!task) throw new Error(`Cannot identify a task from branch ${branch || '(detached HEAD)'}.`);

  const { values } = parseArgs({ options: { base: { type: 'string' } } });
  const base = values.base ?? `origin/swarm/p${task[1]}`;
  const taskId = task[2].toUpperCase();
  const tasks = git('show', '--end-of-options', `${base}:.kiro/specs/steady-strides-site/tasks.md`);
  const owned = ownershipGlobs(tasks, taskId);
  if (owned.length === 0) throw new Error(`No Owns paths found for ${taskId} in ${base}.`);

  owned.push(`.swarm/{decisions,requests,reports}/${taskId}*.md`);
  const changed = git('diff', '--name-only', '--no-renames', '-z', '--end-of-options', `${base}...HEAD`)
    .split('\0')
    .filter(Boolean);
  const violations = changed.filter((file) => !owned.some((glob) => posix.matchesGlob(file, glob)));

  if (violations.length > 0) {
    console.error(`${taskId} changed paths outside its Owns list:`);
    for (const file of violations) console.error(`  ${file}`);
    process.exitCode = 1;
  } else {
    console.log(`${taskId} owns all ${changed.length} changed paths.`);
  }
}

try {
  checkOwnership();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
