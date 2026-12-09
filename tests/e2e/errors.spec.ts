import { expect, test } from '@playwright/test';

test.describe('Admin', () => {
    test.use({ storageState: 'tests/e2e/.auth/admin.json' });

    test('Response 404 opens the not found page', async ({ page }) => {
        await page.goto('/admin/company/subscription/999999/show');

        await expect(page.getByRole('heading', { name: 'Страница не найдена' })).toBeVisible();
    });
});

test.describe('Director', () => {
    test.use({ storageState: 'tests/e2e/.auth/director.json' });

    test('Response 403 opens the forbidden page', async ({ page }) => {
        await page.goto('/admin/company/subscription');

        await expect(page).toHaveURL('/common/forbidden');
        await expect(page.getByRole('heading', { name: 'Нет доступа к разделу' })).toBeVisible();
    });
});
