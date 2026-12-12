import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import NotificationIndexPage from '@/app/(panel)/common/user/notification/page';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

const notifications = {
    data: [{ id: 1, type: 'message', text: 'Text 1', is_seen: false, created_at: '2026-12-09 10:00:00' }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Common notification index page', () => {
    it('requests the notifications by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(notifications);

        await renderServer(
            <NotificationIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.is_seen': '0' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('common/user/notification', { 'filter.is_seen': '0' });
        expect(screen.getByRole('heading', { name: 'Уведомления' })).toBeInTheDocument();
        expect(screen.getByLabelText('is_seen')).toHaveValue('0');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'message', 'Text 1', 'Нет', '09.12.2026 10:00:00', '']);
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/common/user/notification/1/show');
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.is_seen=0&page=2'),
        );
    });

    it('marks all notifications as seen', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(notifications);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <NotificationIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />,
        );

        await user.click(screen.getByRole('button', { name: 'Прочитать все' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalled());
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'common/user/notification/mark-all-seen',
            expect.any(FormData),
            expect.any(String),
        );
    });
});
