import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import NotificationCreatePage from '@/app/(panel)/admin/user/notification/create/page';
import { renderServer } from '@tests/unit/server';
import { sendRequest } from '@/lib/utils/actions';

describe('Admin notification create page', () => {
    it('sends the notification to the filtered users and returns to the users', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(<NotificationCreatePage />);

        expect(screen.getByRole('heading', { name: 'Новое уведомление' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Назад/ })).toHaveAttribute('href', '/admin/user/user');
        expect(screen.getByText('Получатели')).toBeInTheDocument();
        expect(screen.getByLabelText('company_id')).toBeInTheDocument();

        await userEvent.selectOptions(screen.getByLabelText('type', { selector: 'select[name="type"]' }), 'message');
        await userEvent.type(screen.getByLabelText('text'), 'Hello');
        await userEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/user/user'));

        const data = vi.mocked(sendRequest).mock.calls[0]?.[2];

        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'admin/user/notification',
            expect.any(FormData),
            expect.any(String),
        );
        expect(data?.get('type')).toBe('message');
        expect(data?.get('text')).toBe('Hello');
        expect(data?.has('filter.company_id')).toBe(false);
    });
});
