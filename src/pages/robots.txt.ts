import type { APIRoute } from 'astro';
import { IS_PRODUCTION } from '../lib/env';
import { robotsTxt } from '../lib/seo';

export const GET: APIRoute = () =>
  new Response(robotsTxt(IS_PRODUCTION), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
