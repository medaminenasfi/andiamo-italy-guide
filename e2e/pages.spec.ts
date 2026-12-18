import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PAGE_IDS } from '../src/app/core/routing/pages';
import { CONTENT_PATHS } from '../src/generated/content-paths';

const WIDTHS = [320, 360, 390, 414, 430, 768, 1024, 1280, 1366, 1440, 1920];
const PAGES = new Set<string>(['', ...CONTENT_PATHS, ...PAGE_IDS]);

for (const language of ['', 'ar', 'en']) {
  for (const page of PAGES) {
    const url = '/' + [language, page].filter(Boolean).join('/');

    test(`${url} loads cleanly and fits every width`, async ({ page: browser }) => {
      const errors: string[] = [];
      browser.on('console', (message) => {
        if (['error', 'warning'].includes(message.type())) {
          errors.push(message.text());
        }
      });
      browser.on('pageerror', (error) => errors.push(error.message));

      await browser.goto(url);
      await expect(browser.locator('h1')).toHaveCount(1);
      for (const width of WIDTHS) {
        await browser.setViewportSize({ width, height: 844 });
        const overflow = await browser.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `horizontal overflow at ${width}px`).toBe(0);
      }
      expect(errors).toEqual([]);
    });
  }
}

for (const url of [
  '/',
  '/ar',
  '/parcours',
  '/parcours/dossier-visa',
  '/ar/parcours/rendez-vous-visa',
  '/apres-arrivee',
  '/logement',
  '/checklists',
  '/ar/garant',
  '/programmes',
  '/ar/programmes',
  '/dates-limites',
  '/budget',
  '/lexique',
  '/ar/lexique',
  '/faq',
  '/a-propos',
  '/villes/ancona',
  '/ar/parcours/dossier-visa',
  '/ar/logement',
  '/ar/faq',
  '/en/parcours/temoignage',
  '/en/a-propos',
]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${url} has no accessibility violation in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(url);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

      await page.locator('header button[aria-haspopup=dialog]').click();
      await expect(page.locator('dialog.drawer')).toBeVisible();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }
}

for (const [width, url] of [
  [320, '/'],
  [320, '/parcours'],
  [1440, '/parcours'],
  [320, '/parcours/dossier-visa'],
  [1440, '/parcours/dossier-visa'],
  [320, '/checklists'],
  [320, '/garant'],
  [320, '/programmes'],
  [1440, '/programmes'],
  [320, '/dates-limites'],
  [320, '/budget'],
  [320, '/lexique'],
] as const) {
  test(`touch targets of ${url} are at least 44px at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url);
    // Links inside a sentence are exempt (WCAG 2.5.8).
    const small = await page
      .locator('a:visible, button:visible, summary:visible')
      .evaluateAll((elements) =>
        elements
          // Hydration can replace compiled HTML: skip nodes already removed from the page.
          .filter((element) => element.isConnected && !element.matches('.sr-only, .rich-text a'))
          .map((element) => ({ text: element.textContent, box: element.getBoundingClientRect() }))
          .filter(({ box }) => box.height < 44 || box.width < 44)
          .map(({ text, box }) => `${text?.trim()} ${box.width}x${box.height}`),
      );
    expect(small).toEqual([]);
  });
}
