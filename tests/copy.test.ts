import { expect, test } from 'vitest';
import '../src/config/routes';
import { registry } from '../src/content/helpers';
import { readPrivateDoc } from './private-docs';

import.meta.glob('../src/content/**/*.ts', { eager: true });

const rawBrief = readPrivateDoc('docs/owner-content-brief.md');
const brief = (rawBrief ?? '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
const resolved = readPrivateDoc('.swarm/decisions/RESOLVED.md');

test.skipIf(rawBrief === null)(
  'owner copy matches the normalized brief verbatim',
  () => {
    expect(registry.owner.size).toBeGreaterThan(0);
    expect([...registry.owner].filter((text) => !brief.includes(text))).toEqual(
      [],
    );
  },
);

test.skipIf(resolved === null)(
  'approved copy cites a recorded decision',
  () => {
    const notes = resolved ?? '';
    const decisions = new Set(
      [
        ...notes.matchAll(
          /^\s*(?:- )?(?:\*\*)?RESOLUTION \((DN-\d+)\):[^\S\r\n]*\S/gm,
        ),
      ].map((match) => match[1]),
    );
    expect(
      [...registry.approved].filter(([, decision]) => !decisions.has(decision)),
    ).toEqual([]);
  },
);

test('pending copy is inventoried and blocks Phase 3', () => {
  const pending = [...registry.pending].sort(([left], [right]) =>
    left.localeCompare(right),
  );
  if (pending.length) {
    console.info(
      `Pending copy (${pending.length})\n${pending.map(([text, decision]) => `${decision ?? 'No decision ID'} ${JSON.stringify(text)}`).join('\n')}`,
    );
  }
  if (process.env.SS_PHASE === '3') expect(pending).toEqual([]);
});

test('written interface and pending copy avoid the AV-17 filler terms', () => {
  const filler =
    /\b(?:welcome to our website|we are passionate about|leverage|holistic|empower\w*|robust|journey|unlock)\b/i;
  expect(
    [...registry.ui, ...registry.pending.keys()].filter((text) =>
      filler.test(text),
    ),
  ).toEqual([]);
});
