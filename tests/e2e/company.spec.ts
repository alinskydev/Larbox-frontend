import { expect, test } from '@playwright/test';

test.describe('Admin', () => {
    test.use({ storageState: 'tests/e2e/.auth/admin.json' });

    test('Creating a company shows a toast and the company in the list', async ({ page }) => {
        const name = `Company E2E ${Date.now()}`;

        await page.goto('/admin/company/company/create');
        await page.getByLabel('Название', { exact: true }).fill(name);
        await page.getByLabel('Адрес', { exact: true }).fill('Address E2E');
        await page.getByLabel('Уровень подписки', { exact: true }).fill('Subscription 1');
        await page.getByRole('option', { name: 'Subscription 1', exact: true }).click();

        await page.getByLabel('Логин директора', { exact: true }).fill(`director-${Date.now()}@local.host`);
        await page.getByLabel('Телефон директора', { exact: true }).fill('901234567');
        await page.getByLabel('Пароль директора', { exact: true }).fill('User_1234');
        await page.getByLabel('Подтверждение пароля директора', { exact: true }).fill('User_1234');
        await page.getByLabel('Роли директора', { exact: true }).click();
        await page.getByRole('option').first().click();
        await page.keyboard.press('Escape');

        await page.getByRole('button', { name: 'Добавить' }).click();
        await page.getByLabel('Название Telegram-чата', { exact: true }).fill('Chat E2E');
        await page.getByLabel('ID Telegram-чата', { exact: true }).fill('1');
        await page.getByLabel('Подтверждение', { exact: true }).check();
        await page.getByRole('button', { name: 'Сохранить' }).click();

        await expect(page.getByText('Изменения сохранены')).toBeVisible();
        await expect(page).toHaveURL('/admin/company/company');

        await page.getByLabel('Название', { exact: true }).fill(name);
        await page.getByRole('button', { name: 'Найти' }).click();

        await expect(page.getByRole('row', { name })).toBeVisible();
    });
});

test.describe('Director', () => {
    test.use({ storageState: 'tests/e2e/.auth/director.json' });

    test('Updating the company shows a toast and the company in the list', async ({ page }) => {
        const address = `Address E2E ${Date.now()}`;

        await page.goto('/company/company/company');
        await page.getByTitle('Изменить').first().click();
        await page.getByLabel('Адрес', { exact: true }).fill(address);
        await page.getByRole('button', { name: 'Сохранить' }).click();

        await expect(page.getByText('Изменения сохранены')).toBeVisible();
        await expect(page).toHaveURL('/company/company/company');
        await expect(page.getByRole('row', { name: address })).toBeVisible();
    });
});
