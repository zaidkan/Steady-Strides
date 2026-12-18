import type { AstroIntegration } from 'astro';

export default function featureRoutes(): AstroIntegration {
  return { name: 'feature-routes', hooks: {} };
}
