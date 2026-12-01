import { expect, test } from '@playwright/test';

test('start page shows drl as its h1 @REQ-1-1', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toHaveText('drl');
});

test('start page has the document title drl @REQ-1-1', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle('drl');
});
