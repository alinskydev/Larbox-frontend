import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ResetPasswordSendCodePage from '@/app/common/auth/reset-password/send-code/page';
import ToastProvider from '@/components/providers/ToastProvider';
import { apiUrl } from '@/lib/config/app';
import { renderServer } from '@tests/unit/server';

describe('Reset password send code page', () => {
    it('sends the code, tells about it and opens the next step', async () => {
        const user = userEvent.setup();
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Sent' }));

        await renderServer(
            <ToastProvider>
                <ResetPasswordSendCodePage />
            </ToastProvider>,
        );

        await user.type(screen.getByLabelText('username'), 'admin@local.host');
        await user.click(screen.getByRole('button', { name: 'Отправить код' }));

        expect(await screen.findByText('Если такой пользователь есть, код отправлен на почту')).toBeInTheDocument();
        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/common/auth/reset-password/complete'));
        expect(fetch.mock.calls[0]?.[0]).toBe(`${apiUrl}/common/auth/reset-password/send-code`);
    });
});
