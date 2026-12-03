# ajayideborah.github.io

Personal portfolio of **Deborah Miracle Ajayi**, QA Engineer. Built with Astro + TypeScript and tested on every push with Playwright and axe-core.

**Live:** https://ajayideborah.github.io · **Latest test report:** https://ajayideborah.github.io/qa-report/

## Stack

- [Astro](https://astro.build) (static output), MDX content collections for case studies
- Playwright (desktop + mobile Chromium) with `@axe-core/playwright`
- GitHub Actions → GitHub Pages; the Playwright HTML report is published with the site

## Run locally

```bash
npm ci
npm run dev           # http://localhost:4321
npm run build && npm test
```

To use an already-installed Chrome instead of Playwright's download: `CHROME_PATH=/path/to/chrome npm test`.

## What the tests cover

| Spec | Checks |
| --- | --- |
| `smoke.spec.ts` | Every page returns 200, has a single correct `h1`, title and meta description, no console errors; nav state; case-study navigation; CV is a real PDF; contact links; custom 404; **no real client names leak onto the site** |
| `a11y.spec.ts` | Zero WCAG 2.2 A/AA violations (axe) on every page; skip link works by keyboard |
| `links.spec.ts` | Crawls every page and verifies all internal links resolve; external `_blank` links use `noopener` |

## Editing content

- **Personal details / photo:** `src/site.ts` (add a photo at `public/images/deborah.jpg` and set `photo`)
- **Case studies:** `src/content/work/*.mdx` (frontmatter drives cards and metrics; set `repo:` to link a test suite)
- **Experience, skills, other projects:** `src/data.ts`
- **CV:** replace `public/Ajayi_Deborah_Miracle_QA_Engineer_CV.pdf`

Client names other than Zone are anonymised on purpose; `tests/pages.ts` lists names that must never appear.
