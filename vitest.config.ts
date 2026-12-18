import { existsSync } from 'node:fs';
import { getViteConfig } from 'astro/config';
import type { ViteUserConfig } from 'vitest/config';

const config: ViteUserConfig = {
  test: {
    passWithNoTests:
      process.env.SS_REQUIRE_ALL_CHECKS !== '1' && !existsSync(new URL('./tests/', import.meta.url)),
  },
};

export default getViteConfig(config);
