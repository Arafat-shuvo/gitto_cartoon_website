const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders all 30 curated destinations initially', async ({ page }) => {
  await expect(page.locator('.destination-card')).toHaveCount(30);
  await expect(page.locator('#result-count')).toHaveText('30');
});

test('searches destination names, countries, and descriptions', async ({ page }) => {
  const search = page.locator('#search');

  await search.fill('Comic Book Plus');
  await expect(page.locator('.destination-card')).toHaveCount(1);
  await expect(page.locator('.destination-card h3')).toHaveText('Comic Book Plus');

  await search.fill('South Korea');
  await expect(page.locator('.destination-card')).toHaveCount(3);

  await search.fill('vertical-scroll');
  await expect(page.locator('.destination-card')).toHaveCount(1);
  await expect(page.locator('.destination-card h3')).toHaveText('WEBTOON');
});

test('filters by category and clears filters from the empty state', async ({ page }) => {
  await page.locator('[data-filter="Manga"]').click();
  await expect(page.locator('.destination-card')).toHaveCount(10);

  await page.locator('#search').fill('no-such-destination');
  await expect(page.locator('#empty-state')).toBeVisible();

  await page.locator('#clear-search').click();
  await expect(page.locator('.destination-card')).toHaveCount(30);
  await expect(page.locator('#empty-state')).toBeHidden();
});

test('opens the selected official destination and resets the reader on close', async ({ page }) => {
  await page.locator('[data-read="7"]').click();

  await expect(page.locator('#reader-active')).toBeVisible();
  await expect(page.locator('#reader-title')).toHaveText('WEBTOON');
  await expect(page.locator('#reader-external')).toHaveAttribute('href', 'https://www.webtoons.com/en/');

  await page.locator('#reader-close').click();
  await expect(page.locator('#reader-active')).toBeHidden();
  await expect(page.locator('#reader-placeholder')).toBeVisible();
  await expect(page.locator('#reader-external')).toHaveAttribute('href', '#');
  await expect(page.locator('#fallback-link')).toHaveAttribute('href', '#');
});

test('does not introduce horizontal page overflow at common viewport widths', async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth
    }));
    expect(
      dimensions.document,
      `Unexpected horizontal overflow at ${width}px viewport`
    ).toBeLessThanOrEqual(dimensions.viewport);
  }
});
