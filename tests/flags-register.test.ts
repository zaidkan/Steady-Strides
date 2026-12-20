import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { convertToTsx } from '@astrojs/astro2tsx';
import ts from 'typescript';
import { expect, test } from 'vitest';
import { flags } from '../src/content/flags';
import { readPrivateDoc } from './private-docs';

const root = fileURLToPath(new URL('..', import.meta.url));

const register = readPrivateDoc('docs/flags-register.md');

test.skipIf(register === null)(
  'flag IDs match the owner and agent tables',
  () => {
    const documented = [
      ...(register ?? '').matchAll(
        /^\|\s*(?:\*\*)?((?:OWNER|AGENT)-\d+)(?:\*\*)?\s*\|/gm,
      ),
    ].map((match) => match[1]);
    expect(documented).toHaveLength(new Set(documented).size);
    expect(Object.keys(flags).sort()).toEqual(documented.sort());
  },
);

test('literal launch flag references exist in the register', () => {
  const unknown: string[] = [];

  for (const file of globSync('src/**/*.{astro,ts,tsx}', { cwd: root })) {
    const filename = new URL(
      file.replaceAll('\\', '/'),
      new URL('../', import.meta.url),
    );
    const source = readFileSync(filename, 'utf8');
    if (!/\b(?:ContentSlot|requireAtLaunch)\b/.test(source)) continue;

    const input = file.endsWith('.astro')
      ? convertToTsx(source, { filename: file }).code
      : source;
    const tree = ts.createSourceFile(
      file,
      input,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );

    function check(expression: ts.Node | undefined) {
      if (
        expression &&
        ts.isStringLiteralLike(expression) &&
        !Object.hasOwn(flags, expression.text)
      ) {
        unknown.push(`${file} uses ${expression.text}`);
      }
    }

    function visit(node: ts.Node) {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === 'requireAtLaunch'
      ) {
        check(node.arguments[1]);
      }
      if (
        (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
        node.tagName.getText(tree) === 'ContentSlot'
      ) {
        for (const attribute of node.attributes.properties) {
          if (
            ts.isJsxAttribute(attribute) &&
            attribute.name.getText(tree) === 'flag'
          ) {
            const value = attribute.initializer;
            check(
              value && ts.isJsxExpression(value) ? value.expression : value,
            );
          }
        }
      }
      ts.forEachChild(node, visit);
    }

    visit(tree);
  }

  expect(unknown).toEqual([]);
});
