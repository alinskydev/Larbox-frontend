import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SubscriptionShowPage from '@/app/(panel)/admin/company/subscription/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const subscription = {
    id: 1,
    name: 'Premium',
    description: 'For big companies',
    record_limits: { users: 10, products: 1000 },
    created_at: '2026-12-09 10:00:00',
};

describe('Admin subscription show page', () => {
    it('shows the subscription with the sorted record limits', async () => {
        vi.mocked(get).mockResolvedValue(subscription);

        await renderServer(
            <SubscriptionShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        const limits = screen.getAllByText(/^record_limits\./).map(({ textContent }) => textContent);

        expect(get).toHaveBeenCalledWith('admin/company/subscription/1');
        expect(screen.getByRole('heading', { name: 'Premium' })).toBeInTheDocument();
        expect(screen.getByText('For big companies')).toBeInTheDocument();
        expect(limits).toEqual(['record_limits.products', 'record_limits.users']);
        expect(screen.getByText('1,000')).toBeInTheDocument();
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(subscription);

        await renderServer(
            <UserProvider user={createUser(['admin.company.subscription.update'])}>
                <SubscriptionShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/admin/company/subscription/1/update',
        );
    });

    it('hides the update button without the permission', async () => {
        vi.mocked(get).mockResolvedValue(subscription);

        await renderServer(
            <UserProvider user={createUser(['admin.company.subscription.show'])}>
                <SubscriptionShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });
});
