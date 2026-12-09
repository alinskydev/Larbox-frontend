import { expect, test } from '@playwright/test';

test.use({ storageState: 'tests/e2e/.auth/admin.json' });

test('Validation errors are shown at their fields', async ({ page }) => {
    await page.goto('/admin/company/subscription/create');
    await page.getByRole('button', { name: 'Сохранить' }).click();

    await expect(page.locator('div:has(> label[for="name"]) > span')).not.toBeEmpty();
    await expect(page.locator('div:has(> label[for="description"]) > span')).not.toBeEmpty();
    await expect(page).toHaveURL('/admin/company/subscription/create');
});

test('Saving shows a toast and the updated list', async ({ page }) => {
    const name = `Subscription E2E ${Date.now()}`;

    await page.goto('/admin/company/subscription/create');
    await page.getByLabel('name', { exact: true }).fill(name);
    await page.getByLabel('description', { exact: true }).fill('Description E2E');
    await page.getByRole('button', { name: 'Сохранить' }).click();

    await expect(page.getByText('Изменения сохранены')).toBeVisible();
    await expect(page).toHaveURL('/admin/company/subscription');
    await expect(page.getByRole('row', { name })).toBeVisible();
});

test('Filter is kept in the URL and reset', async ({ page }) => {
    await page.goto('/admin/company/subscription');
    await page.getByLabel('name', { exact: true }).fill('Subscription 1');
    await page.getByRole('button', { name: 'Найти' }).click();

    await expect(page).toHaveURL('/admin/company/subscription?filter.name=Subscription+1');

    await page.reload();

    await expect(page.getByLabel('name', { exact: true })).toHaveValue('Subscription 1');

    await page.getByRole('link', { name: 'Сбросить' }).click();

    await expect(page).toHaveURL('/admin/company/subscription');
    await expect(page.getByLabel('name', { exact: true })).toHaveValue('');
});
