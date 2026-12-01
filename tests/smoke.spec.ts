import { test, expect } from '@playwright/test';
import { pages, forbiddenClientNames } from './pages';

for (const { path, h1 } of pages) {
  test.describe(`page ${path}`, () => {
    test('renders with one h1, a title and no console errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(h1);
      await expect(page).toHaveTitle(/Deborah Miracle Ajayi/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
      expect(errors).toEqual([]);
    });

    test('does not leak real client names', async ({ page }) => {
      await page.goto(path);
      const text = await page.locator('main').innerText();
      for (const name of forbiddenClientNames) {
        expect(text, `"${name}" found on ${path}`).not.toMatch(new RegExp(`\\b${name}\\b`, 'i'));
      }
    });
  });
}

test('header nav marks the current page', async ({ page }) => {
  await page.goto('/about');
  const current = page.getByRole('navigation', { name: 'Main' }).locator('[aria-current="page"]');
  await expect(current).toHaveCount(1);
  await expect(current).toHaveText('About');
});

test('case study nav: home card → case study → next case study', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /digital wallet/i }).click();
  await expect(page).toHaveURL(/\/work\/payments-wallet\/?$/);
  await expect(page.getByLabel('Results at a glance')).toContainText('0');
  await page.getByRole('link', { name: /next case study/i }).click();
  await expect(page).toHaveURL(/\/work\/cardless-banking-e2e\/?$/);
});

test('CV is downloadable as a real PDF', async ({ page, request }) => {
  await page.goto('/cv');
  const href = await page.getByRole('link', { name: 'Download PDF' }).getAttribute('href');
  expect(href).toMatch(/\.pdf$/);
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
  expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('contact links point to the right places', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer.getByRole('link', { name: 'Email' })).toHaveAttribute('href', /^mailto:.+@.+/);
  await expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/in\//);
  await expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', /github\.com\/ajayideborah/);
  // Phone number is intentionally not published.
  await expect(page.locator('body')).not.toContainText('+234');
});

test('unknown routes serve the custom 404 page', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText(/defect/i);
});
