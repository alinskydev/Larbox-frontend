import { existsSync, readFileSync } from 'node:fs';
import { expect, test as setup } from '@playwright/test';

const users = {
    admin: [process.env.E2E_ADMIN_USERNAME, process.env.E2E_ADMIN_PASSWORD],
    director: [process.env.E2E_DIRECTOR_USERNAME, process.env.E2E_DIRECTOR_PASSWORD],
};

for (const [role, [username, password]] of Object.entries(users)) {
    setup(`Sign in: ${role}`, async ({ page }) => {
        const statePath = `tests/e2e/.auth/${role}.json`;

        if (existsSync(statePath)) await page.context().addCookies(JSON.parse(readFileSync(statePath, 'utf8')).cookies);

        await page.goto('/');

        if (page.url().includes('/common/auth/login')) {
            if (!username || !password) {
                throw new Error(
                    `Set E2E_${role.toUpperCase()}_USERNAME and E2E_${role.toUpperCase()}_PASSWORD in .env`,
                );
            }

            await page.getByLabel('username', { exact: true }).fill(username);
            await page.getByLabel('password', { exact: true }).fill(password);
            await page.getByRole('button', { name: 'Войти' }).click();

            await expect(page).not.toHaveURL(/\/common\/auth\/login/);
        }

        await expect(page.getByRole('navigation')).toBeVisible();
        await page.context().storageState({ path: statePath });
    });
}
