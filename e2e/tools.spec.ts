import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('checklist progress is saved, exported and reset after confirmation', async ({ page }) => {
  await page.goto('/checklists');
  const passport = page.getByRole('checkbox', { name: /Passeport et photo/ });
  const visa = page.locator('section').filter({ has: page.locator('#visa') });
  await passport.check();
  await page.getByRole('checkbox', { name: /Codice fiscale/ }).check();
  await expect(visa.getByText('1 sur 17')).toBeVisible();

  await page.reload();
  await expect(passport).toBeChecked();

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Télécharger en texte' }).click();
  const text = await readFile(await (await download).path(), 'utf8');
  expect(text).toContain('[x] Passeport et photo');

  await visa.getByRole('button', { name: 'Décocher cette liste' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Annuler' }).click();
  await expect(passport).toBeChecked();

  await visa.getByRole('button', { name: 'Décocher cette liste' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Décocher' }).click();
  await expect(passport).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: /Codice fiscale/ })).toBeChecked();
});

test('progress follows the visitor into Arabic', async ({ page }) => {
  await page.goto('/checklists');
  await page.getByRole('checkbox', { name: /Admission reçue/ }).check();
  await page.getByRole('link', { name: 'العربية' }).click();
  await expect(page.getByRole('checkbox', { name: /الحصول على القبول/ })).toBeChecked();
});

test('the Universitaly statuses explain each step and link to the official site', async ({
  page,
}) => {
  await page.goto('/checklists');
  await page.getByRole('link', { name: 'Suivre ma pré-inscription Universitaly' }).click();
  const block = page.locator('#universitaly');
  await expect(block).toBeInViewport();
  for (const status of [
    'Iniziata',
    "Inviata all'Istituzione",
    "Rifiutata dall'Istituzione",
    "Inoltrata all'Ambasciata",
  ]) {
    await expect(block.getByText(status, { exact: true })).toBeVisible();
  }
  await expect(block.getByRole('link', { name: 'Ouvrir Universitaly' })).toHaveAttribute(
    'href',
    'https://www.universitaly.it/',
  );
});

test('printing keeps the lists and hides the interface', async ({ page }) => {
  await page.goto('/checklists');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('checkbox')).toHaveCount(40);
  await expect(page.getByText('Passeport et photo').first()).toBeVisible();
  await expect(page.locator('header').first()).toBeHidden();
  await expect(page.getByRole('button', { name: 'Imprimer' })).toBeHidden();
  const pdf = (await page.pdf({ format: 'A4' })).toString('latin1');
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(2);
});

test('the guarantor helper shows the documents of the chosen profile', async ({ page }) => {
  await page.goto('/garant');
  await expect(page.getByText('6 derniers bulletins de salaire')).toBeVisible();
  await page.getByRole('radio', { name: /Commerçant/ }).check();
  await expect(page.getByText('Extrait du registre du commerce')).toBeVisible();
  await expect(page.getByText('6 derniers bulletins de salaire')).toBeHidden();
  await expect(page.getByText('Relevé de compte des 6 derniers mois')).toBeVisible();
});

test('ticking a scam sign shows a warning', async ({ page }) => {
  await page.goto('/logement');
  await expect(page.getByText(/Aucun signe coché/)).toBeVisible();
  await page.getByRole('checkbox', { name: /prix est trop bas/ }).check();
  await expect(page.getByText(/Signes cochés : 1\. N’envoyez pas d’argent/)).toBeVisible();
});

test('the budget compares monthly expenses with the blocked account transfer', async ({ page }) => {
  await page.goto('/budget');
  const summary = page.locator('section').filter({ has: page.locator('#budget-summary') });
  // Retry until hydration has attached the handlers.
  await expect(async () => {
    await page.getByLabel('Ville de référence').selectOption('venezia');
    await page
      .getByRole('button', { name: 'Pré-remplir avec cette ville' })
      .click({ timeout: 1000 });
    await expect(page.getByLabel('Logement')).toHaveValue('550', { timeout: 500 });
  }).toPass();
  await expect(summary.getByText(/Il vous manque/)).toBeVisible();

  await page.getByLabel('Logement').fill('300');
  await page.getByLabel('Logement').blur();
  await expect(summary.getByText(/Il vous reste/)).toBeVisible();

  await page.reload();
  await expect(page.getByLabel('Logement')).toHaveValue('300');
  await page.getByRole('button', { name: 'Tout remettre à zéro' }).click();
  await expect(page.getByLabel('Logement')).toHaveValue('0');
});

test('the glossary finds Italian and Tunisian words', async ({ page }) => {
  await page.goto('/lexique');
  await expect(async () => {
    await page.getByLabel('Rechercher un mot').fill('questura');
    await expect(page.getByText(/Mots affichés : 1 sur/)).toBeVisible({ timeout: 500 });
  }).toPass();
  await page.getByLabel('Rechercher un mot').fill('');
  await page.getByLabel('Thème', { exact: true }).selectOption('tunisie');
  await expect(page.getByText('Madhmoun', { exact: true })).toBeVisible();
  await expect(page.getByText('Questura', { exact: true })).toBeHidden();
});
