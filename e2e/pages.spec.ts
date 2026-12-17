import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const WIDTHS = [320, 360, 390, 414, 768, 1024, 1280, 1440, 1920];
const PAGES = [
  '',
  'parcours',
  'checklists',
  'garant',
  'dates-limites',
  'programmes',
  'apres-arrivee',
  'logement',
  'villes',
  'budget',
  'lexique',
  'faq',
  'a-propos',
];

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

for (const url of ['/', '/ar', '/parcours', '/ar/parcours']) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${url} has no accessibility violation in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(url);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

      await page.locator('header button[aria-haspopup=dialog]').click();
      await expect(page.locator('dialog')).toBeVisible();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }
}

for (const width of [320, 1440]) {
  test(`touch targets are at least 44px at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/parcours');
    const small = await page.locator('a:visible, button:visible').evaluateAll((elements) =>
      elements
        .filter((element) => !element.matches('.sr-only'))
        .map((element) => ({ text: element.textContent, box: element.getBoundingClientRect() }))
        .filter(({ box }) => box.height < 44 || box.width < 44)
        .map(({ text, box }) => `${text?.trim()} ${box.width}x${box.height}`),
    );
    expect(small).toEqual([]);
  });
}
