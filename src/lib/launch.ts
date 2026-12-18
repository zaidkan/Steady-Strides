import { features } from '../config/features';
import { flags, isOpen } from '../content/flags';
import { site } from '../content/site';
import type { FlagId } from '../content/types';
import { STRICT } from './env';
import { donateHref } from './links';

export const missingAtLaunch = new Set<FlagId>(
  (Object.keys(flags) as FlagId[]).filter(isOpen),
);

export function requireAtLaunch<T>(value: T, flag: FlagId): T {
  if (!Object.hasOwn(flags, flag))
    throw new Error(`Unknown launch flag "${flag}"`);

  const empty =
    value === null ||
    value === undefined ||
    (typeof value === 'string' && value.trim() === '') ||
    (Array.isArray(value) && value.length === 0);
  if (empty) {
    missingAtLaunch.add(flag);
    assertLaunchReadiness();
  }
  return value;
}

export function assertLaunchConfiguration(): void {
  if (features.donations) donateHref();
  if (features.irsApproved && !/^\d{2}-\d{7}$/.test(site.ein ?? '')) {
    throw new Error(
      'features.irsApproved requires site.ein in NN-NNNNNNN format',
    );
  }
}

export function assertLaunchReadiness(): void {
  if (STRICT && missingAtLaunch.size > 0) {
    throw new Error(
      `Open launch flags: ${[...missingAtLaunch].sort().join(', ')}`,
    );
  }
}
