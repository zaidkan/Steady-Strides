import { expect, test } from 'vitest';
import { fleschKincaidGrade } from '../scripts/readability.mjs';
import '../src/config/routes';
import { registry } from '../src/content/helpers';

import.meta.glob('../src/content/**/*.ts', { eager: true });

test('readability scores straightforward and complex copy differently', () => {
  expect(fleschKincaidGrade('')).toBe(0);
  expect(
    fleschKincaidGrade('Ask us for help. We can call you.'),
  ).toBeLessThanOrEqual(8);
  expect(
    fleschKincaidGrade(
      'Interdisciplinary coordination facilitates comprehensive implementation.',
    ),
  ).toBeGreaterThan(8);
});

test('written copy above grade eight is flagged', () => {
  const aboveGradeEight = (strings: Iterable<string>) =>
    [...new Set(strings)]
      .map((text) => ({ text, grade: fleschKincaidGrade(text) }))
      .filter(({ grade }) => grade > 8);

  const owner = aboveGradeEight(registry.owner);
  if (owner.length) console.info('Owner copy above grade 8 (DN-13)', owner);

  const authored = aboveGradeEight([
    ...registry.ui,
    ...registry.pending.keys(),
  ]);
  if (authored.length)
    console.warn('Interface and pending copy above grade 8', authored);
  if (process.env.SS_PHASE === '3') expect(authored).toEqual([]);
});
