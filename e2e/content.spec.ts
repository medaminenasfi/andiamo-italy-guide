import { expect, test } from '@playwright/test';

test('a student goes from the home page to a step and on to the next one', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('main')
    .getByRole('link', { name: /Préparer le dossier de visa/ })
    .click();
  await expect(page).toHaveURL('/parcours/dossier-visa');
  await expect(page.locator('h1')).toHaveText('Préparer le dossier de visa');
  await expect(page.getByText('Étape 7', { exact: true })).toBeVisible();
  await expect(page.getByText(/Dernière vérification : 25 novembre 2026/)).toBeVisible();

  await page
    .getByRole('navigation', { name: 'Pages suivante et précédente' })
    .getByRole('link', { name: /rendez-vous visa/ })
    .click();
  await expect(page).toHaveURL('/parcours/rendez-vous-visa');
});

test('the table of contents scrolls below the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/parcours/dossier-visa');
  await page
    .getByRole('navigation', { name: 'Sur cette page' })
    .getByRole('link', { name: 'La preuve financière' })
    .click();
  await expect(page).toHaveURL(/#la-preuve-financiere$/);
  const top = await page
    .locator('#la-preuve-financiere')
    .evaluate((e) => e.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(64);
  expect(top).toBeLessThan(200);
});

test('tables become cards on phones', async ({ page }) => {
  await page.goto('/parcours/temoignage');
  const row = page.getByRole('row').nth(1);
  await expect(row).toHaveCSS('display', 'table-row');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(row).toHaveCSS('display', 'block');
});

test('untranslated pages say so, keep French left to right and stay out of search', async ({
  page,
}) => {
  await page.goto('/ar/parcours/rendez-vous-visa');
  await expect(page.locator('h1')).toHaveText('الذهاب إلى موعد التأشيرة');
  await expect(page.getByText('هذا المحتوى غير مترجم بعد')).toBeVisible();
  await expect(page.locator('app-content-body [lang=fr]')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');

  await page.getByRole('link', { name: 'liste des documents' }).click();
  await expect(page).toHaveURL('/ar/parcours/dossier-visa');
});

test('French content pages can be indexed and carry their own description', async ({ page }) => {
  await page.goto('/logement');
  await expect(page).toHaveTitle('Logement | StudiaItalia');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'index, follow');
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /arnaque/);
});
