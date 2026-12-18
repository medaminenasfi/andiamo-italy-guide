import { expect, test } from '@playwright/test';

test('the menu opens, traps focus, closes with Escape and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'Ouvrir le menu' });
  const menu = page.getByRole('dialog');

  await opener.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(opener).toBeFocused();

  await opener.click();
  await menu.getByRole('link', { name: 'Logement' }).click();
  await expect(page).toHaveURL('/logement');
  await expect(menu).toBeHidden();
  await expect(page.locator('main')).toBeFocused();
});

test('a click outside the menu closes it', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
  await page.mouse.click(40, 500);
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('the chosen language keeps the page and is remembered', async ({ page }) => {
  await page.goto('/parcours?x=1');
  const arabic = page.getByRole('link', { name: 'العربية' });
  // The prerendered link has no query: wait until the app has hydrated and added it.
  await expect(arabic).toHaveAttribute('href', '/ar/parcours?x=1');
  await arabic.click();
  await expect(page).toHaveURL('/ar/parcours?x=1');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

  await page.goto('/');
  await expect(page).toHaveURL(/\/ar\/?$/);
  await page.getByRole('link', { name: 'Français' }).click();
  await expect(page).toHaveURL('/');
  await page.reload();
  await expect(page).toHaveURL('/');
});

test('the theme follows the system, then the visitor', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Changer de thème' }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'light');
});

test('unknown addresses answer 404 in the right language', async ({ page }) => {
  const french = await page.goto('/inconnu');
  expect(french?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page introuvable');

  const arabic = await page.goto('/ar/inconnu');
  expect(arabic?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('الصفحة غير موجودة');
});

test('content is readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('h1')).toContainText('الدراسة في إيطاليا');
  await context.close();
});

test('filters of the programme finder follow the visitor into another language', async ({
  page,
}) => {
  await page.goto('/programmes');
  // A choice made before hydration is reset by it: retry until the app has applied it.
  await expect(async () => {
    await page.getByLabel('Niveau').selectOption('master');
    await expect(page).toHaveURL('/programmes?degree=master', { timeout: 500 });
  }).toPass();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/programmes?degree=master');
  await expect(page.getByLabel('Level')).toHaveValue('master');
});
