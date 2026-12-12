import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import NotificationCreatePage from '@/app/(panel)/admin/user/notification/create/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';

const enums = {
    User: {
        NotificationType: {
            announcement: 'Объявление',
            message: 'Сообщение',
            excel_export_completed: 'Экспорт завершён',
        },
    },
};

describe('Admin notification create page', () => {
    it('sends the notification without the empty filters and returns to the users', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <NotificationCreatePage />
            </LocaleProvider>,
        );

        const typeInput = screen.getByLabelText('type', { selector: 'select[name="type"]' });

        expect(screen.getByRole('heading', { name: 'Новое уведомление' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Назад/ })).toHaveAttribute('href', '/admin/user/user');
        expect(screen.getByText('Получатели')).toBeInTheDocument();
        expect(screen.getByLabelText('company_id')).toBeInTheDocument();
        expect(
            within(typeInput)
                .getAllByRole('option')
                .map(({ textContent }) => textContent),
        ).toEqual(['Не выбрано', 'Объявление', 'Сообщение']);

        await user.selectOptions(typeInput, 'message');
        await user.type(screen.getByLabelText('text'), 'Hello');
        await user.click(screen.getByRole('button', { name: 'Отправить' }));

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
        expect(data?.has('filter.type')).toBe(false);
        expect(data?.has('filter.company_id')).toBe(false);
    });
});
