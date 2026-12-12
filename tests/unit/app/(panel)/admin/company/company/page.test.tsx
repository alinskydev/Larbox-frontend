import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CompanyIndexPage from '@/app/(panel)/admin/company/company/page';
import UserProvider from '@/components/providers/UserProvider';
import { searchRecords } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const companies = {
    data: [
        {
            id: 1,
            name: 'Larbox',
            parent: { name: 'Holding' },
            subscription: { name: 'Premium' },
            director: { username: 'director@local.host' },
            created_at: '2026-12-09 10:00:00',
        },
        { id: 2, name: 'Old', created_at: '2026-12-09 11:00:00', is_deleted: true },
    ],
    meta: { current_page: 1, last_page: 2, total: 2 },
};

describe('Admin company index page', () => {
    it('requests the companies by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(companies);
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 2, name: 'Premium' }] });

        await renderServer(
            <CompanyIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Lar', 'filter.subscription_id': '2' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/company/company', {
            'filter.name': 'Lar',
            'filter.subscription_id': '2',
            'with[]': ['parent', 'subscription', 'director.profile'],
        });
        expect(screen.getByLabelText('name')).toHaveValue('Lar');
        await waitFor(() => expect(screen.getByLabelText('subscription_id')).toHaveAttribute('placeholder', 'Premium'));
        expect(searchRecords).toHaveBeenCalledWith(
            'common/record/company_subscription',
            'value',
            { 'filter.id': ['2'] },
            undefined,
            undefined,
            'value',
        );
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/admin/company/company');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', '', 'Larbox', 'Holding', 'Premium', 'director@local.host', '09.12.2026 10:00:00', '']);
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Восстановить')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Lar&filter.subscription_id=2&page=2'),
        );
    });

    it('shows the create button, the row actions and the deleted filter by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(companies);

        await renderServer(
            <UserProvider
                user={createUser([
                    'admin.company.company.create',
                    'admin.company.company.show',
                    'admin.company.company.restore',
                ])}
            >
                <CompanyIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/admin/company/company/create');
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/company/company/1/show');
        expect(screen.getByTitle('Восстановить')).toBeInTheDocument();
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
});
