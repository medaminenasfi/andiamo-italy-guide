import { readFile } from 'node:fs/promises';
import { expect, Page, test } from '@playwright/test';

const count = (shown: number) => new RegExp(`Programmes affichés : ${shown} sur 29`);

/** A choice made before hydration is reset by it: retry until the app has applied it. */
async function choose(page: Page, label: string, value: string): Promise<void> {
  await expect(async () => {
    await page.getByLabel(label).selectOption(value);
    await expect(page).toHaveURL(new RegExp(`=${value}`), { timeout: 500 });
  }).toPass();
}

test('filters narrow the list and live in a shareable link', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/programmes');
  await expect(page.getByText(count(29))).toBeVisible();

  await choose(page, 'Niveau', 'master');
  await choose(page, 'Langue des cours', 'en');
  await choose(page, 'Ville', 'Messina');
  await expect(page.getByText(count(3))).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Data Science' })).toBeVisible();
  await expect(page).toHaveURL(/degree=master&lang=en&city=Messina/);

  await page.getByRole('button', { name: 'Copier le lien de cette recherche' }).click();
  await expect(page.getByText(/Lien copié/)).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());

  const other = await context.newPage();
  await other.goto(link);
  await expect(other.getByText(count(3))).toBeVisible();
  await expect(other.getByLabel('Ville')).toHaveValue('Messina');

  await page.getByLabel('Rechercher').fill('universita messina security');
  await expect(page.getByText(count(1))).toBeVisible();
  await page.getByRole('button', { name: 'Effacer les filtres' }).click();
  await expect(page.getByText(count(29))).toBeVisible();
  await expect(page).toHaveURL(/\/programmes$/);
});

test('favourites are saved and can be shared as a selection', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/programmes');
  const star = page.getByRole('button', { name: 'Ajouter aux favoris : Data Science' });
  await star.click();
  await page.getByRole('button', { name: 'Ajouter aux favoris : Computer Engineering' }).click();
  await expect(star).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  await expect(star).toHaveAttribute('aria-pressed', 'true');
  await page.getByLabel('Seulement mes favoris').check();
  await expect(page.getByText(count(2))).toBeVisible();

  await page.getByRole('button', { name: 'Copier le lien de cette recherche' }).click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toContain('ids=');

  // Someone else opens the link: no favourites of their own, but the shared selection.
  const friend = await (await context.browser()!.newContext()).newPage();
  await friend.goto(link);
  await expect(friend.getByText(count(2))).toBeVisible();
  await expect(friend.getByText('Vous voyez une sélection partagée avec vous.')).toBeVisible();
  await friend.getByRole('button', { name: 'Voir tous les programmes' }).click();
  await expect(friend.getByText(count(29))).toBeVisible();
});

test('deadlines can be added to a calendar', async ({ page }) => {
  await page.goto('/dates-limites');
  await expect(
    page.getByText('Date limite des rendez-vous visa chez Almaviva', { exact: true }),
  ).toBeVisible();
  await expect(page.getByText('Officiel 2026/27').first()).toBeVisible();

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Ajouter toutes les dates à l’agenda' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('dates-limites-italie.ics');
  const ics = await readFile(await file.path(), 'utf8');
  expect(ics).toContain('DTSTART;VALUE=DATE:20261130');
  expect(ics.replace(/\r\n /g, '')).toContain(
    'SUMMARY:2e appel : candidats qui demandent un visa (Università di Messina)',
  );
  expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(16);
});

test('a programme links to its university dates', async ({ page }) => {
  await page.goto('/programmes');
  await page
    .getByRole('link', { name: 'Dates de l’université : Università di Messina' })
    .first()
    .click();
  await expect(page).toHaveURL(/\/dates-limites#messina$/);
  await expect(page.getByRole('heading', { name: 'Università di Messina' })).toBeInViewport();
});
