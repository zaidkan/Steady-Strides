import { expect, test } from 'vitest';
import { drawnShare } from '../src/scripts/motion';

test('a connector draws on the way down and never undraws', () => {
  const tops = [900, 800, 500, 200, 700, 1200, 100];
  const shares: number[] = [];
  let share = 0;
  for (const top of tops) {
    share = drawnShare(share, top, 80, 800);
    shares.push(share);
  }

  expect(shares[0]).toBe(0);
  expect(shares[1]).toBe(0);
  expect(shares[2]).toBeCloseTo(300 / 572);
  expect(shares[3]).toBe(1);
  // Scrolling back up, then down again.
  expect(shares.slice(4)).toEqual([1, 1, 1]);
});

test('a partly drawn connector holds its place on the way back up', () => {
  const partial = drawnShare(0, 500, 80, 800);
  expect(drawnShare(partial, 750, 80, 800)).toBe(partial);
  expect(drawnShare(partial, 400, 80, 800)).toBeGreaterThan(partial);
});
