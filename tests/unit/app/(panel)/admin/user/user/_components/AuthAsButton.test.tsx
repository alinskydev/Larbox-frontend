import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import AuthAsButton from '@/app/(panel)/admin/user/user/_components/AuthAsButton';
import ToastProvider from '@/components/providers/ToastProvider';
import { saveToken, sendRequest } from '@/lib/utils/actions';

describe('AuthAsButton', () => {
    it('saves the token of the user and opens the home page', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: { token: 'Bearer 2|token' } });

        render(<AuthAsButton url="admin/user/user/2/auth-as" />);

        await user.click(screen.getByRole('button', { name: 'Войти под пользователем' }));

        await waitFor(() => expect(useRouter().refresh).toHaveBeenCalled());
        expect(window.confirm).toHaveBeenCalledWith('Войти под этим пользователем?');
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/user/user/2/auth-as',
            expect.any(FormData),
            expect.any(String),
        );
        expect(saveToken).toHaveBeenCalledWith('Bearer 2|token');
        expect(useRouter().replace).toHaveBeenCalledWith('/');
    });

    it('does not send the request when the confirmation is canceled', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(false);

        render(<AuthAsButton url="admin/user/user/2/auth-as" />);

        await user.click(screen.getByRole('button', { name: 'Войти под пользователем' }));

        expect(sendRequest).not.toHaveBeenCalled();
    });

    it('shows the error and keeps the token', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({
            ok: false,
            status: 400,
            data: { message: 'Пользователь не относится к компании' },
        });

        render(
            <ToastProvider>
                <AuthAsButton url="admin/user/user/1/auth-as" />
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Войти под пользователем' }));

        expect(await screen.findByText('Пользователь не относится к компании')).toBeInTheDocument();
        expect(saveToken).not.toHaveBeenCalled();
        expect(useRouter().replace).not.toHaveBeenCalled();
    });
});
