import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RoleShowPage from '@/app/(panel)/company/user/role/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const role = {
    id: 4,
    name: 'Employee 1',
    description: 'Sales',
    routes: ['company.product.product.index'],
    created_at: '2026-12-09 10:00:00',
};

describe('Company role show page', () => {
    it('requests the role and shows it with the routes', async () => {
        vi.mocked(get).mockResolvedValue(role);

        await renderServer(<RoleShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('company/user/role/4');
        expect(screen.getByRole('heading', { name: 'Employee 1' })).toBeInTheDocument();
        expect(screen.getByText('Sales')).toBeInTheDocument();
        expect(screen.getByText('company.product.product.index')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(role);

        await renderServer(
            <UserProvider user={createUser(['company.user.role.update'])}>
                <RoleShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute('href', '/company/user/role/4/update');
    });
});
