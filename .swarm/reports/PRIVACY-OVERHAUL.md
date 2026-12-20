# Privacy page overhaul

Started from `origin/main` at `6f2d76c` and rebased onto `959924e` to retain the shared date formatter. The page reuses the existing privacy description for the lead and moves the existing revision date beside the title. The local navigation uses the policy's own headings and jumps to focusable destinations.

The four forms have labeled field lists, outline icons and navy rules. At widths of `48em` and above they sit in two columns. A separate grid lays out how the information is used, where it goes, how it is shared and what to avoid sending. The analytics section and corresponding jump link share the existing provider condition. The closing navy panel carries the existing deletion statement and contact action.

`src/content/pages/privacy.ts` and the form schemas were untouched. The DN-19 wording, date, provider names, deletion language and contact destination are read from the same data as before. The page reuses the site's fonts and inline icon component.

## Chrome verification

| Width | Profile | Form cards | CLS | axe violations |
| ---: | --- | ---: | ---: | ---: |
| 320px | iPhone emulation | 1 column | 0 | 0 |
| 375px | iPhone emulation | 1 column | 0 | 0 |
| 768px | iPad emulation | 2 columns | 0 | 0 |
| 1280px | Desktop Chrome | 2 columns | 0 | 0 |

All four widths fit without horizontal overflow. The existing skip link reached `main`. Each jump link moved keyboard focus to its heading and left the heading clear of the header. The six jump links and the contact button had visible keyboard focus and targets of at least 44×44 CSS px. The contact button opened `/contact/`. Heading order and reduced-motion behavior passed. Impeccable reported zero findings in the changed page.

The slow-4G preview test used cold cache, 150ms latency, 1,600/750kbps throughput and 4× CPU throttling. Three runs per width recorded CLS `0` at 320, 375 and 768px. At 1280px the shared preview notice contributed `0.000113` in all three runs. The trace had one entry, from notice text during font loading. The unchanged Contact page reproduced the identical entry under the same conditions.

## Repository checks

| Command | Result |
| --- | --- |
| `npm run build` | 9 static pages built. |
| `npm run check` | Passed on the original base. The rebased check reported two inherited `TS2339` errors in the `llms` routes listed below. |
| `npm run lint` | ESLint and HTML validation passed. |
| `npm test -- --run` | 43 tests passed across 6 files. |
| `npm run verify:dist` | 9 HTML pages and built CSS checked. |
| `npm run verify:a11y` | All 9 URLs passed with zero errors. |
| `npm run verify:links` | All 17 scanned links passed. The six Privacy jump links also passed the Chrome keyboard tests. |
| Production build and dist check | Both passed with `CONTEXT=production`. All 12 cold slow-4G Privacy runs recorded CLS `0`, with three runs at each width. |

On the rebased branch, `src/pages/llms-full.txt.ts:53` and `src/pages/llms.txt.ts:36` read `site.footer.disclaimer`. The property is defined at `site.disclaimer`. The two references and the site object match `origin/main`. All other listed repository commands passed on the rebased branch.
