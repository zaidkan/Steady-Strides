import type { integrations } from '../config/integrations';
import { parseExternalUrl } from './links';

interface EmailAdapter {
  action: string;
  fieldName: 'email' | 'EMAIL';
}

export function emailAdapter({
  provider,
  actionUrl,
}: {
  provider: typeof integrations.email.provider;
  actionUrl: string;
}): EmailAdapter | null {
  if (provider === 'netlify') return null;

  const url = parseExternalUrl(actionUrl);
  if (url?.protocol !== 'https:') {
    throw new Error(
      `integrations.email.actionUrl must be an absolute HTTPS URL for ${provider}.`,
    );
  }

  return {
    action: url.href,
    fieldName: provider === 'mailchimp' ? 'EMAIL' : 'email',
  };
}
