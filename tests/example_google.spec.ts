import { test, expect } from '@playwright/test';

test('@NVTES-TC-3 has title', async ({ page }) => {
  await page.goto('https://www.aiotests.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/AIO Tests/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://www.aiotests.com/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Features' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Features That Matter' })).toBeVisible();
});
