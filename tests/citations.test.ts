import { experimental_AstroContainer } from 'astro/container';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type {
  CitationIndex,
  ClaimEntry,
  ClaimId,
  SourceId,
  WhyContent,
} from '../src/content/types';
import { readPrivateDoc } from './private-docs';

// Synthetic test input exercises rendering without changing any editorial claim.
function example(
  id: ClaimId,
  sourceIds: SourceId[],
  status: ClaimEntry['status'] = 'needs-review',
): ClaimEntry {
  return { id, sourceIds, status, text: 'Citation example.' };
}

const first = 'appalachia-rates-mortality';
const second = 'ohio-mortality-rank-18pct';
const third = 'nine-of-ten-appalachia';
const noLink = 'ohio-alliance-vinton';
const cdc = 'cdc-appalachia';
const ohio = 'ohio-u-diabetes-belt';
const kff = 'kff-diabetes-deaths';
// Cold component transforms and private-document reads can exceed Vitest's default.
const coldLoadTest = { timeout: 30_000 };

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('SS_STRICT', '0');
  vi.stubEnv('CONTEXT', 'deploy-preview');
});

afterEach(() => vi.unstubAllEnvs());

describe('citation index', () => {
  it('numbers linked sources from verified claims in first-appearance order', async () => {
    const { buildCitationIndex } = await import('../src/lib/citations');
    const input = [
      example(first, [kff]),
      example(second, [ohio, cdc, ohio], 'verified'),
      example(third, [noLink, cdc, kff], 'verified'),
    ];
    const index = buildCitationIndex(input);
    expect(index.sourceIds).toEqual([ohio, cdc, kff]);
    expect([...index.numbers]).toEqual([
      [ohio, 1],
      [cdc, 2],
      [kff, 3],
    ]);
    expect(index.claimIdsBySource.get(cdc)).toEqual([second, third]);
    expect(index.claimIdsBySource.get(kff)).toEqual([third]);
    expect(index.numbers.has(noLink)).toBe(false);
    expect(buildCitationIndex(input)).toEqual(index);
  });

  it('rejects unknown claim and source IDs', async () => {
    const { buildCitationIndex } = await import('../src/lib/citations');
    expect(() =>
      buildCitationIndex([example('unknown' as ClaimId, [])]),
    ).toThrow('Unknown claim ID unknown');
    expect(() =>
      buildCitationIndex([example(first, ['unknown' as SourceId])]),
    ).toThrow(`Unknown source ID unknown for claim ${first}`);
  });

  it('validates any claims introduced by the Why page against the owner brief', coldLoadTest, async () => {
    const { why }: { why: Partial<WhyContent> } =
      await import('../src/content/pages/why');
    const { registry } = await import('../src/content/helpers');
    const { buildCitationIndex } = await import('../src/lib/citations');
    const rawBrief = readPrivateDoc('docs/owner-content-brief.md');
    const claims = why.claims ?? [];
    expect(() => buildCitationIndex(claims)).not.toThrow();
    // The owner brief is private; without it only the index check runs.
    if (rawBrief === null) return;
    const brief = rawBrief.replace(/\*+/g, '').replace(/\s+/g, ' ');
    for (const claim of claims) {
      expect(
        brief.includes(claim.text) || registry.approved.has(claim.text),
        claim.id,
      ).toBe(true);
    }
  });
});

describe('strict citation guard', () => {
  it('aggregates review, no-source, and missing-link problems into one error', async () => {
    vi.stubEnv('SS_STRICT', '1');
    const { buildCitationIndex } = await import('../src/lib/citations');
    expect(() =>
      buildCitationIndex([
        example(first, [cdc]),
        example(second, [], 'verified'),
        example(third, [cdc, noLink], 'verified'),
      ]),
    ).toThrow(
      [
        `Unverified claim ${first}: needs-review`,
        `Unverified claim ${second}: no sources`,
        `Unverified claim ${third}: source link missing`,
      ].join('\n'),
    );
  });

  it('keeps a component-level backstop when no index was built for an unverified claim', coldLoadTest, async () => {
    vi.stubEnv('SS_STRICT', '1');
    const { requireCited } = await import('../src/lib/citations');
    const { default: Claim } = await import('../src/components/Claim.astro');
    const claim = example(first, [cdc], 'blocked');
    const index: CitationIndex = {
      numbers: new Map(),
      sourceIds: [],
      claimIdsBySource: new Map(),
    };
    expect(() => requireCited(claim)).toThrow(`Unverified claim ${first}`);
    const container = await experimental_AstroContainer.create();
    await expect(
      container.renderToString(Claim, { props: { claim, index } }),
    ).rejects.toThrow(`Unverified claim ${first}`);
  });
});

describe('citation rendering', () => {
  it('marks unverified text and distinguishes broken source links in preview', coldLoadTest, async () => {
    const { buildCitationIndex } = await import('../src/lib/citations');
    const { default: Claim } = await import('../src/components/Claim.astro');
    const container = await experimental_AstroContainer.create();
    const unverified = example(first, [cdc]);
    const missing = example(third, [noLink], 'verified');
    const index = buildCitationIndex([unverified, missing]);
    const preview = await container.renderToString(Claim, {
      props: { claim: unverified, index },
    });
    expect(preview).toContain('Citation example.');
    expect(preview).toContain('Unsourced claim · OWNER-01');
    expect(preview).not.toContain('href=');
    const missingPreview = await container.renderToString(Claim, {
      props: { claim: missing, index },
    });
    expect(missingPreview).toContain('Source link missing');
    expect(missingPreview).not.toContain('href=');
  });

  it('hides unverified or unlinked claims in production and keeps valid footnotes', coldLoadTest, async () => {
    vi.stubEnv('CONTEXT', 'production');
    const { buildCitationIndex } = await import('../src/lib/citations');
    const { default: Claim } = await import('../src/components/Claim.astro');
    const { default: SourceList } =
      await import('../src/components/SourceList.astro');
    const container = await experimental_AstroContainer.create();
    const hidden = [
      example(first, [ohio]),
      example(second, [noLink], 'verified'),
    ];
    const visible = example(third, [noLink, cdc], 'verified');
    const index = buildCitationIndex([...hidden, visible]);
    for (const claim of hidden) {
      expect(
        (
          await container.renderToString(Claim, { props: { claim, index } })
        ).trim(),
      ).toBe('');
    }

    const claimHtml = await container.renderToString(Claim, {
      props: { claim: visible, index },
    });
    const listHtml = await container.renderToString(SourceList, {
      props: { index, headingId: 'sources-heading' },
    });
    expect(claimHtml).toContain('Citation example.');
    expect(claimHtml).not.toContain('Source link missing');
    expect(claimHtml).toContain(`href="#source-${cdc}"`);
    expect(claimHtml).toContain(`id="cite-${third}-1"`);
    expect(listHtml).toContain('aria-labelledby="sources-heading"');
    expect(listHtml).toContain(`id="source-${cdc}"`);
    expect(listHtml).toContain(`href="#cite-${third}-1"`);
    expect(listHtml).not.toContain(`source-${ohio}`);
    expect(listHtml).not.toContain(`source-${noLink}`);
  });
});
