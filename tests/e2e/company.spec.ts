import { expect, test } from '@playwright/test';

test.use({ storageState: 'tests/e2e/.auth/admin.json' });

test('Filter choice is kept in the URL', async ({ page }) => {
    await page.goto('/admin/company/company');
    await page.getByLabel('Головные и дочерние').selectOption({ label: 'Только дочерние' });
    await page.getByRole('button', { name: 'Найти' }).click();

    await expect(page).toHaveURL(/filter\.is_root=0/);

    await page.reload();

    await expect(page.getByLabel('Головные и дочерние')).toHaveValue('0');
});
