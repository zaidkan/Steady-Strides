import { features } from '../config/features';
import { integrations } from '../config/integrations';
import { href } from '../config/routes';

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
