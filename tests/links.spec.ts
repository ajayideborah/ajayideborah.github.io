import { test, expect } from '@playwright/test';
import { pages } from './pages';

// Paths that only exist in the deployed site (injected by CI after the build).
const DEPLOY_ONLY = ['/qa-report/'];

test('every internal link resolves (crawl from all pages)', async ({ page, request, baseURL }) => {
  const seen = new Map<string, string>(); // target → first page linking to it

  for (const { path } of pages) {
    await page.goto(path);
    const hrefs = await page.locator('a[href]').evaluateAll((as) =>
      as.map((a) => (a as HTMLAnchorElement).href),
    );
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin !== new URL(baseURL!).origin) continue;
      const target = url.pathname;
      if (DEPLOY_ONLY.includes(target)) continue;
      if (!seen.has(target)) seen.set(target, path);
    }
  }

  const broken: string[] = [];
  for (const [target, from] of seen) {
    const res = await request.get(target);
    if (res.status() >= 400) broken.push(`${target} (${res.status()}) linked from ${from}`);
  }
  expect(broken, broken.join('\n')).toEqual([]);
  expect(seen.size).toBeGreaterThanOrEqual(pages.length);
});

test('external links open safely', async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    const unsafe = await page.locator('a[target="_blank"]').evaluateAll((as) =>
      as.filter((a) => !/noopener/.test(a.getAttribute('rel') ?? '')).map((a) => a.outerHTML),
    );
    expect(unsafe, `on ${path}`).toEqual([]);
  }
});
