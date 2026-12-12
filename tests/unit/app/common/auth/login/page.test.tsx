import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import LoginPage from '@/app/common/auth/login/page';
import { apiUrl } from '@/lib/config/app';
import { saveToken } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';

describe('Login page', () => {
    it('signs in and opens the home page', async () => {
        const user = userEvent.setup();
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ token: '1|token' }));

        await renderServer(<LoginPage />);

        await user.type(screen.getByLabelText('username'), 'admin@local.host');
        await user.type(screen.getByLabelText('password'), 'secret');
        await user.click(screen.getByRole('button', { name: 'Войти' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/'));
        expect(fetch.mock.calls[0]?.[0]).toBe(`${apiUrl}/common/auth/login`);
        expect(saveToken).toHaveBeenCalledWith('1|token');
    });

    it('links to the password reset', async () => {
        await renderServer(<LoginPage />);

        expect(screen.getByRole('link', { name: 'Забыли пароль?' })).toHaveAttribute(
            'href',
            '/common/auth/reset-password/send-code',
        );
    });
});
