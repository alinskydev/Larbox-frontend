import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RoleIndexPage from '@/app/(panel)/admin/user/role/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const roles = {
    data: [
        {
            id: 1,
            name: 'Admin 1',
            type: 'admin',
            description: 'Description 1',
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Admin role index page', () => {
    it('requests the roles by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(roles);

        await renderServer(
            <RoleIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Adm' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/user/role', { 'filter.name': 'Adm' });
        expect(screen.getByLabelText('name')).toHaveValue('Adm');
        expect(screen.getAllByRole('row')[1]).toHaveTextContent('1Admin 1adminDescription 109.12.2026 10:00:00');
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' }).getAttribute('href')).toContain('filter.name=Adm&page=2');
    });

    it('shows the create button and the row actions to the superadmin', async () => {
        vi.mocked(get).mockResolvedValue(roles);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <RoleIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/admin/user/role/create');
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/user/role/1/show');
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/user/role/1/update');
        expect(screen.getByTitle('Удалить')).toBeInTheDocument();
    });
});
