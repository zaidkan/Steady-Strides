import { sources } from '../content/sources';
import type {
  CitationIndex,
  ClaimEntry,
  ClaimId,
  SourceId,
} from '../content/types';
import { STRICT } from './env';
import { missingAtLaunch } from './launch';

const knownClaims: Record<ClaimId, true> = {
  'appalachia-rates-mortality': true,
  'ohio-mortality-rank-18pct': true,
  'nine-of-ten-appalachia': true,
};

type Issue = 'unverified' | 'no-sources' | 'missing-link';

interface CitationCheck {
  sourceIds: SourceId[];
  issue: Issue | null;
}

export function sourceLink(id: SourceId): string | null {
  const url = Object.hasOwn(sources, id) ? sources[id].url : null;
  return url && URL.canParse(url) && new URL(url).protocol === 'https:'
    ? url
    : null;
}

function inspectClaim(claim: ClaimEntry): CitationCheck {
  if (!Object.hasOwn(knownClaims, claim.id)) {
    throw new Error(`Unknown claim ID ${claim.id}`);
  }

  const ids = [...new Set(claim.sourceIds)];
  for (const id of ids) {
    if (!Object.hasOwn(sources, id)) {
      throw new Error(`Unknown source ID ${id} for claim ${claim.id}`);
    }
  }

  if (claim.status !== 'verified')
    return { sourceIds: [], issue: 'unverified' };
  if (ids.length === 0) return { sourceIds: [], issue: 'no-sources' };

  const sourceIds = ids.filter((id) => sourceLink(id) !== null);
  return {
    sourceIds,
    issue: sourceIds.length === ids.length ? null : 'missing-link',
  };
}

// G3-07: a strict citation failure stops the build before the launch-flag
// summary prints, so the same error carries the open flags as well.
function strictError(issues: string[]): Error {
  const open = [...missingAtLaunch].sort();
  const flags = open.length ? `\nOpen launch flags: ${open.join(', ')}` : '';
  return new Error(issues.join('\n') + flags);
}

function issueMessage(claim: ClaimEntry, issue: Issue): string {
  const reason = {
    unverified: claim.status,
    'no-sources': 'no sources',
    'missing-link': 'source link missing',
  }[issue];
  return `Unverified claim ${claim.id}: ${reason}`;
}

export function requireCited(claim: ClaimEntry): CitationCheck {
  const check = inspectClaim(claim);
  if (STRICT && check.issue) {
    throw strictError([issueMessage(claim, check.issue)]);
  }
  return check;
}

export function buildCitationIndex(claims: ClaimEntry[]): CitationIndex {
  const numbers = new Map<SourceId, number>();
  const claimIdsBySource = new Map<SourceId, ClaimId[]>();
  const issues = new Set<string>();

  for (const claim of claims) {
    const check = inspectClaim(claim);
    if (check.issue) issues.add(issueMessage(claim, check.issue));

    for (const id of check.sourceIds) {
      const refs = claimIdsBySource.get(id);
      if (!refs) {
        numbers.set(id, numbers.size + 1);
        claimIdsBySource.set(id, [claim.id]);
      } else if (!refs.includes(claim.id)) {
        refs.push(claim.id);
      }
    }
  }

  if (STRICT && issues.size > 0) {
    throw strictError([...issues]);
  }

  return { numbers, sourceIds: [...numbers.keys()], claimIdsBySource };
}

export function indexedSourceIds(
  ids: SourceId[],
  index: CitationIndex,
  claimId: ClaimId,
): SourceId[] {
  return [...new Set(ids)].filter(
    (id) =>
      index.sourceIds.includes(id) &&
      index.numbers.has(id) &&
      index.claimIdsBySource.get(id)?.includes(claimId) &&
      sourceLink(id) !== null,
  );
}
