import { expect, test } from '@playwright/test';

test('the journey shows every step from Tunis to Italy and starts at the first one', async ({
  page,
}) => {
  await page.goto('/parcours');
  const milestones = page.locator('app-journey-milestone');
  await expect(milestones).toHaveCount(17);
  await expect(
    page.getByRole('heading', { name: 'En Tunisie : préparer le départ' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'En Italie : arriver et s’installer' }),
  ).toBeVisible();
  await expect(page.getByText('Étapes terminées : 0 sur 13')).toBeVisible();
  await expect(milestones.first().getByText('Vous êtes ici')).toBeVisible();
});

test('progress comes from the ticked checklist boxes', async ({ page }) => {
  await page.goto('/parcours');
  await page.evaluate(() =>
    localStorage.setItem('studia:checklist', JSON.stringify(['diplomes-traduits'])),
  );
  await page.reload();
  await expect(page.getByText('Étapes terminées : 1 sur 13')).toBeVisible();
  const [first, second] = [0, 1].map((n) => page.locator('app-journey-milestone').nth(n));
  await expect(first.getByText('Fait · 1/1')).toBeVisible();
  await expect(second.getByText('Vous êtes ici')).toBeVisible();
  await expect(
    page.getByRole('img', { name: /Étapes terminées : 1 sur 13/ }).first(),
  ).toBeAttached();

  await first.getByText('Vos cases à cocher (1/1)').click();
  await expect(first.getByText('Diplômes traduits')).toBeVisible();
  await first.getByRole('link', { name: 'Lire l’étape' }).click();
  await expect(page).toHaveURL('/parcours/traduction-diplomes');
});

test('the route switches to a tall layout on phones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/parcours');
  const maps = page.locator('app-route-map');
  await expect(maps.nth(0)).toBeHidden();
  await expect(maps.nth(1)).toBeVisible();
});
