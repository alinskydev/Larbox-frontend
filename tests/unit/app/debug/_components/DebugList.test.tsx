import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import DebugList from '@/app/debug/_components/DebugList';
import type { DebugEntry } from '@/lib/utils/debug';

const entry: DebugEntry = {
    id: '1',
    time: '10:00:00',
    method: 'POST',
    path: 'admin/company/company',
    requestHeaders: 'Accept-Language: en',
    params: '',
    status: 422,
    duration: 120,
    responseHeaders: 'content-type: application/json',
    response: '{\n    "message": "Invalid"\n}',
};

describe('DebugList', () => {
    it('shows the requests with only the filled blocks', async () => {
        render(<DebugList loadEntries={vi.fn().mockResolvedValue([entry])} clearEntries={vi.fn()} />);

        expect(await screen.findByText('admin/company/company')).toBeInTheDocument();
        expect(screen.getByText('120 мс')).toBeInTheDocument();
        expect(screen.getByText('Заголовки запроса')).toBeInTheDocument();
        expect(screen.queryByText('Параметры')).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Показать ещё' })).not.toBeInTheDocument();
    });

    it('highlights the system request', async () => {
        const systemEntry = { ...entry, id: '2', path: 'common/system' };

        render(<DebugList loadEntries={vi.fn().mockResolvedValue([entry, systemEntry])} clearEntries={vi.fn()} />);

        expect((await screen.findByText('common/system')).closest('summary')).toHaveClass('bg-teal-50');
        expect(screen.getByText('admin/company/company').closest('summary')).not.toHaveClass('bg-teal-50');
    });

    it('loads more requests when the page is full', async () => {
        const user = userEvent.setup();
        const entries = Array.from({ length: 50 }, (_, index) => ({ ...entry, id: String(index) }));
        const loadEntries = vi.fn().mockResolvedValue(entries);

        render(<DebugList loadEntries={loadEntries} clearEntries={vi.fn()} />);

        await user.click(await screen.findByRole('button', { name: 'Показать ещё' }));

        expect(loadEntries).toHaveBeenLastCalledWith(100);
    });

    it('reloads the requests when the window gets the focus', async () => {
        const loadEntries = vi.fn().mockResolvedValue([]);

        render(<DebugList loadEntries={loadEntries} clearEntries={vi.fn()} />);

        await screen.findByText('Запросов пока нет');
        act(() => window.dispatchEvent(new Event('focus')));

        await waitFor(() => expect(loadEntries).toHaveBeenCalledTimes(2));
    });

    it('clears the requests', async () => {
        const user = userEvent.setup();
        const clearEntries = vi.fn().mockResolvedValue(undefined);

        render(<DebugList loadEntries={vi.fn().mockResolvedValue([entry])} clearEntries={clearEntries} />);

        await screen.findByText('admin/company/company');
        await user.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(clearEntries).toHaveBeenCalled();
        expect(await screen.findByText('Запросов пока нет')).toBeInTheDocument();
    });
});
