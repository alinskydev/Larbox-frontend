import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RoleShowPage from '@/app/(panel)/admin/user/role/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const role = {
    id: 1,
    name: 'Admin 1',
    type: 'admin',
    description: 'Description 1',
    routes: ['admin.company.company.index', 'admin.company.company.show'],
    created_at: '2026-12-09 10:00:00',
};

describe('Admin role show page', () => {
    it('requests the role and shows it with the routes', async () => {
        vi.mocked(get).mockResolvedValue(role);

        await renderServer(<RoleShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('admin/user/role/1');
        expect(screen.getByRole('heading', { name: 'Admin 1' })).toBeInTheDocument();
        expect(screen.getByText('Description 1')).toBeInTheDocument();
        expect(screen.getByText('admin.company.company.show')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button to the superadmin', async () => {
        vi.mocked(get).mockResolvedValue(role);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <RoleShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute('href', '/admin/user/role/1/update');
    });
});
