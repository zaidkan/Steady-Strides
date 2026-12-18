export const integrations = {
  riskTest: {
    url: 'https://www.cdc.gov/prediabetes/risktest/index.html',
    provider: 'CDC',
  },
  dppLocator: { url: 'https://dprp.cdc.gov/Registry', provider: 'CDC' },
  forms: { provider: 'netlify', successPath: '/thanks/' },
  email: {
    provider: 'netlify' as 'netlify' | 'mailchimp' | 'buttondown',
    actionUrl: '',
  },
  donation: {
    platform: null as null | 'zeffy' | 'givebutter' | 'paypal-giving-fund',
    url: '',
  },
  analytics: { provider: null as null | 'cloudflare' | 'plausible', token: '' },
} as const;
