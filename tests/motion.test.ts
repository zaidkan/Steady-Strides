import { expect, test } from 'vitest';
import { advance, drawnShare } from '../src/scripts/motion';

/** Shares for a connector at `top` in the document, for each scroll position. */
const sharesAt = (top: number, maxScroll: number, scrolls: number[]) =>
  scrolls.map((y) => drawnShare(top - y, top + 90 - y, 900, y, maxScroll));

test('a connector on screen at load starts undrawn and draws gradually', () => {
  const [first, middle, last] = sharesAt(600, 3000, [0, 160, 450]);
  expect(first).toBe(0);
  expect(middle).toBeGreaterThan(0.3);
  expect(middle).toBeLessThan(0.7);
  expect(last).toBe(1);
});

test('a connector near the bottom finishes within the real scroll range', () => {
  const shares = sharesAt(2900, 2500, [2090, 2300, 2491, 2500]);
  expect(shares[0]).toBe(0);
  expect(shares[1]).toBeCloseTo(210 / 402);
  expect(shares[2]).toBeGreaterThan(0.99);
  expect(shares[3]).toBe(1);
});

test('a page that cannot scroll shows the whole connector', () => {
  expect(sharesAt(600, 0, [0])).toEqual([1]);
});

test('drawing never reverses and never jumps', () => {
  expect(advance(0.6, 0.2, 16)).toBe(0.6);
  let shown = 0;
  let frames = 0;
  while (shown < 1 && frames < 1000) {
    const next = advance(shown, 1, 16);
    expect(next - shown).toBeLessThan(0.02);
    expect(next).toBeGreaterThan(shown);
    shown = next;
    frames++;
  }
  expect(shown).toBe(1);
  expect(frames).toBeGreaterThan(50);
});
