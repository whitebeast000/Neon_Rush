import { test, expect } from '@playwright/test';

test('menu loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Run Fast. Dodge Everything.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});

test('play, pause and resume', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByText('Paused')).toBeVisible();
  await page.getByRole('button', { name: 'Resume' }).click();
  await expect(page.getByText('Paused')).toBeHidden();
});

test('run ends if the player does nothing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.getByText('RUN OVER')).toBeVisible({ timeout: 15000 });
  await page.getByRole('button', { name: 'Play Again' }).click({ timeout: 15000 });
});

test('content pages and ads.txt exist', async ({ request }) => {
  for (const p of ['/ads.txt', '/guides.html', '/privacy.html', '/faq.html']) {
    expect((await request.get(p)).ok()).toBeTruthy();
  }
});