import { expect, test } from '@playwright/test';

test('Guest is redirected to the sign-in page', async ({ page }) => {
    await page.goto('/admin/company/company');

    await expect(page).toHaveURL('/common/auth/login');
});

test('Sign-in error is shown at the field', async ({ page }) => {
    await page.goto('/common/auth/login');
    await page.getByLabel('username', { exact: true }).fill(process.env.E2E_ADMIN_USERNAME ?? '');
    await page.getByLabel('password', { exact: true }).fill('wrong-password');
    await page.getByRole('button', { name: 'Войти' }).click();

    await expect(page.locator('div:has(> label[for="password"]) > span')).not.toBeEmpty();
    await expect(page).toHaveURL('/common/auth/login');
});
