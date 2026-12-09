import { expect, test } from '@playwright/test';

test('Guest is redirected to the sign-in page', async ({ page }) => {
    await page.goto('/admin/company/company');

    await expect(page).toHaveURL('/common/auth/login');
});
