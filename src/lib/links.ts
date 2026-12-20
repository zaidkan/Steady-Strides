import { features } from '../config/features';
import { integrations } from '../config/integrations';
import { href } from '../config/routes';

export function parseExternalUrl(value: string): URL | null {
  const url = URL.parse(value);
  if (url?.protocol === 'mailto:' || url?.protocol === 'tel:') return url;
  return url?.protocol === 'https:' && /^https:\/\/[^/\\?#\s]/i.test(value)
    ? url
    : null;
}

export function donateHref(): string {
  if (!features.donations) return href('involved', 'donate');

  const url = integrations.donation.url.trim();
  if (!url)
    throw new Error('features.donations requires integrations.donation.url');
  return url;
}

export function donateIsExternal(): boolean {
  return features.donations;
}
