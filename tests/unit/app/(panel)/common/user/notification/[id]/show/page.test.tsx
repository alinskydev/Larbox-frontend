import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import NotificationShowPage from '@/app/(panel)/common/user/notification/[id]/show/page';
import { downloadFile } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

describe('Common notification show page', () => {
    it('requests the notification and shows it', async () => {
        vi.mocked(get).mockResolvedValue({
            id: 1,
            type: 'message',
            text: 'Text 1',
            is_seen: true,
            created_at: '2026-12-09 10:00:00',
        });

        await renderServer(
            <NotificationShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('common/user/notification/1');
        expect(screen.getByRole('heading', { name: 'Уведомление' })).toBeInTheDocument();
        expect(screen.getByText('message')).toBeInTheDocument();
        expect(screen.getByText('Text 1')).toBeInTheDocument();
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Скачать файл' })).not.toBeInTheDocument();
    });

    it('downloads the file of the completed export', async () => {
        const user = userEvent.setup();
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
        vi.mocked(get).mockResolvedValue({ id: 2, type: 'excel_export_completed', text: 'Ready' });
        vi.mocked(downloadFile).mockResolvedValue({
            ok: true,
            status: 200,
            data: { name: 'products.xlsx', type: 'application/xlsx', content: 'UERG' },
        });

        await renderServer(
            <NotificationShowPage params={Promise.resolve({ id: '2' })} searchParams={Promise.resolve({})} />,
        );

        await user.click(screen.getByRole('button', { name: 'Скачать файл' }));

        await waitFor(() => expect(downloadFile).toHaveBeenCalledWith('common/user/notification/2/download', {}));
    });
});
