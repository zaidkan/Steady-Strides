# P1-FND-01 font budget

Measured the installed Latin WOFF2 files from both exact-pinned Fontsource packages. The normal variable files cover the design's regular (400) and bold (700) weights.

| Package | Latin WOFF2 file | Weight range | Bytes |
| --- | --- | --- | ---: |
| `@fontsource-variable/league-spartan@5.3.1` | `league-spartan-latin-wght-normal.woff2` | 100–900 | 24,020 |
| `@fontsource-variable/atkinson-hyperlegible-next@5.3.1` | `atkinson-hyperlegible-next-latin-wght-normal.woff2` | 200–800 | 33,996 |
| **Total** | | | **58,016** |

The combined size is **58.016 KB** against the **120 KB** budget in design §3.7, leaving 61,984 bytes. FND-02 can use the variable fonts and preload only the body font as specified.
