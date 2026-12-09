import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import NotificationForm from '@/app/(panel)/admin/user/notification/_components/NotificationForm';
import ToastProvider from '@/components/providers/ToastProvider';
import { sendRequest } from '@/lib/utils/actions';

describe('NotificationForm', () => {
    it('sends only the filled fields and shows the toast', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <NotificationForm url="admin/user/notification" redirectUrl="/admin/user/user">
                    <input name="text" defaultValue="Hello" />
                    <input name="filter.type" defaultValue="" />
                    <button>Send</button>
                </NotificationForm>
            </ToastProvider>,
        );

        await userEvent.click(screen.getByRole('button', { name: 'Send' }));

        expect(await screen.findByText('Уведомления отправлены')).toBeInTheDocument();
        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/user/user'));

        const data = vi.mocked(sendRequest).mock.calls[0]?.[2];

        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'admin/user/notification',
            expect.any(FormData),
            expect.any(String),
        );
        expect(Array.from(data?.keys() ?? [])).toEqual(['text']);
    });
});
