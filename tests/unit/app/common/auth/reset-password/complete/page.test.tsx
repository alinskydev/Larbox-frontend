import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ResetPasswordCompletePage from '@/app/common/auth/reset-password/complete/page';
import { apiUrl } from '@/lib/config/app';
import { saveToken } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';

describe('Reset password complete page', () => {
    it('changes the password, signs in and opens the home page', async () => {
        const user = userEvent.setup();
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ token: '1|token' }));

        await renderServer(<ResetPasswordCompletePage />);

        await user.type(screen.getByLabelText('username'), 'admin@local.host');
        await user.type(screen.getByLabelText('code'), '123456');
        await user.type(screen.getByLabelText('password'), 'secret');
        await user.type(screen.getByLabelText('password_confirmation'), 'secret');
        await user.click(screen.getByRole('button', { name: 'Изменить пароль' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/'));
        expect(fetch.mock.calls[0]?.[0]).toBe(`${apiUrl}/common/auth/reset-password/complete`);
        expect(saveToken).toHaveBeenCalledWith('1|token');
    });

    it('lets the browser fill in the code and keeps its case on phones', async () => {
        await renderServer(<ResetPasswordCompletePage />);

        expect(screen.getByLabelText('code')).toHaveAttribute('autocomplete', 'one-time-code');
        expect(screen.getByLabelText('code')).toHaveAttribute('autocapitalize', 'off');
    });
});
