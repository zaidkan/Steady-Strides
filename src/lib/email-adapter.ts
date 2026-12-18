import { integrations } from '../config/integrations';
import { forms } from '../content/forms';

interface EmailAdapter {
  action: string;
  method: 'POST';
  fieldName: 'email' | 'EMAIL';
  netlify: boolean;
}

export function emailAdapter({
  provider,
  actionUrl,
}: {
  provider: typeof integrations.email.provider;
  actionUrl: string;
}): EmailAdapter {
  if (provider === 'netlify') {
    return {
      action: `${integrations.forms.successPath}?form=${forms.newsletter.name}`,
      method: 'POST',
      fieldName: 'email',
      netlify: true,
    };
  }

  const url = URL.parse(actionUrl);
  if (url?.protocol !== 'https:' || !/^https:\/\/[^/\\?#\s]/i.test(actionUrl)) {
    throw new Error(
      `integrations.email.actionUrl must be an absolute HTTPS URL for ${provider}.`,
    );
  }

  return {
    action: url.href,
    method: 'POST',
    fieldName: provider === 'mailchimp' ? 'EMAIL' : 'email',
    netlify: false,
  };
}
