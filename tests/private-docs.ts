import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

/**
 * Internal planning docs (owner brief, flag register, decision log) are kept
 * out of the public repository. Look for one in SS_PRIVATE_DIR, the repo
 * itself, or a `.dev/` folder beside or above the checkout; tests that need
 * it skip when it is not available (for example on public CI).
 */
export function readPrivateDoc(path: string): string | null {
  const candidates: string[] = [];
  if (process.env.SS_PRIVATE_DIR) {
    candidates.push(join(process.env.SS_PRIVATE_DIR, path));
  }
  candidates.push(join(root, path));
  for (let dir = root; ; dir = dirname(dir)) {
    candidates.push(join(dir, '.dev', path));
    if (dirname(dir) === dir) break;
  }
  const found = candidates.find((file) => existsSync(file));
  return found ? readFileSync(found, 'utf8') : null;
}
