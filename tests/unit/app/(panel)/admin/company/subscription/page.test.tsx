import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SubscriptionIndexPage from '@/app/(panel)/admin/company/subscription/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const subscriptions = {
    data: [{ id: 1, name: 'Premium', description: 'For big companies', created_at: '2026-12-09 10:00:00' }],
    meta: { current_page: 1, last_page: 2, total: 21 },
};

describe('Admin subscription index page', () => {
    it('requests the subscriptions by the filters and shows them with the pagination', async () => {
        vi.mocked(get).mockResolvedValue(subscriptions);

        await renderServer(
            <SubscriptionIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Prem' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/company/subscription', { 'filter.name': 'Prem' });
        expect(screen.getByLabelText('name')).toHaveValue('Prem');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Premium', 'For big companies', '09.12.2026 10:00:00', '']);
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Prem&page=2'),
        );
    });

    it('shows the create button and the row actions by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(subscriptions);

        await renderServer(
            <UserProvider user={createUser(['admin.company.subscription.create', 'admin.company.subscription.update'])}>
                <SubscriptionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/admin/company/subscription/create',
        );
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/company/subscription/1/update');
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
    });
});
