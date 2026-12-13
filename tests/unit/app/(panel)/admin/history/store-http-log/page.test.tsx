import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StoreHttpLogIndexPage from '@/app/(panel)/admin/history/store-http-log/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const logs = {
    data: [
        {
            id: 1,
            request_path: 'product/create',
            response_status: 200,
            company_id: 1,
            creator_id: 2,
            creator: { username: 'director@local.host', profile: { full_name: 'Valiev Ali' } },
            ip: '127.0.0.1',
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

const dictionary = {
    enums: { request_paths: { store: { 'product/list': 'product_list', 'product/create': 'product_create' } } },
};

describe('Admin store http log index page', () => {
    it('requests the logs by the filters and shows them with the request paths of the dictionary', async () => {
        vi.mocked(get).mockResolvedValueOnce(logs).mockResolvedValueOnce(dictionary);

        await renderServer(
            <StoreHttpLogIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.request_path': 'product/create' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/history/store-http-log', {
            'filter.request_path': 'product/create',
            'with[]': ['creator.profile'],
        });
        expect(get).toHaveBeenCalledWith('admin/history/dictionary');
        expect(screen.getByRole('option', { name: 'product_list' })).toHaveValue('product/list');
        expect(screen.getByLabelText('request_path')).toHaveValue('product/create');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'product/create', '200', '1', 'Valiev Ali', '127.0.0.1', '09.12.2026 10:00:00', '']);
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.request_path=product%2Fcreate&page=2'),
        );
    });

    it('shows the username of the creator without a profile', async () => {
        vi.mocked(get)
            .mockResolvedValueOnce({
                ...logs,
                data: [{ ...logs.data[0], creator: { username: 'director@local.host' } }],
            })
            .mockResolvedValueOnce(dictionary);

        await renderServer(
            <StoreHttpLogIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />,
        );

        expect(within(screen.getAllByRole('row')[1]!).getAllByRole('cell')[4]).toHaveTextContent('director@local.host');
    });

    it('shows the link to the log with its date to the superadmin', async () => {
        vi.mocked(get).mockResolvedValueOnce(logs).mockResolvedValueOnce(dictionary);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <StoreHttpLogIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute(
            'href',
            '/admin/history/store-http-log/1/show?filter.created_at.0=2026-12-09+10%3A00%3A00&filter.created_at.1=2026-12-09+10%3A00%3A00',
        );
    });

    it('hides the link from other users', async () => {
        vi.mocked(get).mockResolvedValueOnce(logs).mockResolvedValueOnce(dictionary);

        await renderServer(
            <UserProvider user={createUser(['admin.history.store-http-log.show'])}>
                <StoreHttpLogIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
    });
});
