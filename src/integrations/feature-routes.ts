import type { AstroIntegration } from 'astro';
import { isEnabled, routes } from '../config/routes';
import { IS_PRODUCTION } from '../lib/env';
import {
  assertLaunchConfiguration,
  assertLaunchReadiness,
} from '../lib/launch';

export default function featureRoutes(): AstroIntegration {
  return {
    name: 'feature-routes',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        assertLaunchConfiguration();

        for (const route of routes) {
          if (route.flag && route.entrypoint && isEnabled(route.id)) {
            injectRoute({ pattern: route.path, entrypoint: route.entrypoint });
          }
        }

        if (
          !IS_PRODUCTION &&
          (command === 'dev' || process.env.SS_GALLERY === '1')
        ) {
          injectRoute({
            pattern: '/dev/components/',
            entrypoint: './src/dev/Gallery.astro',
          });
        }
      },
      'astro:build:done': assertLaunchReadiness,
    },
  };
}
