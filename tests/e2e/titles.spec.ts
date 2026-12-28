import { test, expect } from '@playwright/test';

test('titles page lists each title as a cover + title + author + status card', async ({ page }) => {
  await page.goto('/titles/');

  const cards = page.getByTestId('title-card');
  await expect(cards.first()).toBeVisible();

  for (const card of await cards.all()) {
    const cover = card.getByRole('img');
    await expect(cover).toBeVisible();
    await expect(card.getByTestId('title-card-link')).toBeVisible();
    await expect(card.locator('.title-card__author')).toHaveText(/\S/);
    await expect(card.locator('.title-card__status')).toHaveText(
      /^(ongoing|completed|paused|dropped)$/,
    );
    const cardBox = await card.boundingBox();
    const coverBox = await cover.boundingBox();
    expect(coverBox!.width).toBeLessThan(cardBox!.width * 0.6);
  }
});

test('new title links to its published episodes', async ({ page }) => {
  await page.goto('/titles/');
  const title = 'The School Idol Is Bad at Cooking';
  await page.getByTestId('title-card-link').getByText(title, { exact: true }).click();
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  for (const chapter of ['001', '002', '003', '004', '005']) {
    await expect(
      page.locator(`a[href="/titles/school-idol-bad-at-cooking/${chapter}/"]`),
    ).toBeVisible();
  }
});
