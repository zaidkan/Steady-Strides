export const IS_PRODUCTION = process.env.CONTEXT === 'production';
export const STRICT = process.env.SS_STRICT === '1';
export const SITE_URL =
  process.env.SITE_URL ?? 'https://steady-strides.netlify.app';
