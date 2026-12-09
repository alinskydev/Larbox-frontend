import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CompanyIndexPage from '@/app/(panel)/admin/company/company/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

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
    ],
    meta: { current_page: 1, last_page: 1, total: 1 },
};

describe('Admin company index page', () => {
    it('requests the companies by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(companies);

        await renderServer(
            <CompanyIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Lar' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/company/company', {
            'filter.name': 'Lar',
            'with[]': ['parent', 'subscription', 'director.profile'],
        });
        expect(screen.getByLabelText('name')).toHaveValue('Lar');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/admin/company/company');
        expect(screen.getAllByRole('row')[1]).toHaveTextContent(
            'LarboxHoldingPremiumdirector@local.host09.12.2026 10:00:00',
        );
    });

    it('shows the create button and the row actions by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(companies);

        await renderServer(
            <UserProvider user={createUser(['admin.company.company.create', 'admin.company.company.show'])}>
                <CompanyIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/admin/company/company/create');
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/company/company/1/show');
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
});
