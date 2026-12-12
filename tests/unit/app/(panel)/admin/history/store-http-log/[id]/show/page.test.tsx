import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StoreHttpLogShowPage from '@/app/(panel)/admin/history/store-http-log/[id]/show/page';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

const log = {
    id: 1,
    request_path: 'product/create',
    request_path_type: 'product_create',
    request_body: { name: 'Phone' },
    response_body: { id: 5 },
    response_status: 200,
    additional: { brand: 'Apple' },
    ip: '127.0.0.1',
    creator: { username: 'director@local.host' },
    created_at: '2026-12-09 10:00:00',
};

const searchParams = { 'filter.created_at.0': '2026-12-09 10:00:00', 'filter.created_at.1': '2026-12-09 10:00:00' };

describe('Admin store http log show page', () => {
    it('requests the log by its date and shows it with the bodies', async () => {
        vi.mocked(get).mockResolvedValue(log);

        await renderServer(
            <StoreHttpLogShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve(searchParams)} />,
        );

        expect(get).toHaveBeenCalledWith('admin/history/store-http-log/1', {
            ...searchParams,
            'with[]': ['creator.profile'],
        });
        expect(screen.getByRole('heading', { name: 'product/create' })).toBeInTheDocument();
        expect(screen.getByText('product_create')).toBeInTheDocument();
        expect(screen.getByText('127.0.0.1')).toBeInTheDocument();
        expect(screen.getByText('director@local.host')).toBeInTheDocument();
        expect(screen.getByText(/"name": "Phone"/)).toBeInTheDocument();
        expect(screen.getByText(/"id": 5/)).toBeInTheDocument();
        expect(screen.getByText(/"brand": "Apple"/)).toBeInTheDocument();
    });
});
