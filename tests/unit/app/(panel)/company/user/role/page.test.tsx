import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RoleIndexPage from '@/app/(panel)/company/user/role/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const roles = {
    data: [{ id: 4, name: 'Employee 1', description: 'Sales', created_at: '2026-12-09 10:00:00' }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company role index page', () => {
    it('requests the roles by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(roles);

        await renderServer(
            <RoleIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Emp' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/user/role', { 'filter.name': 'Emp' });
        expect(screen.getByLabelText('name')).toHaveValue('Emp');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['4', 'Employee 1', 'Sales', '09.12.2026 10:00:00', '']);
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Emp&page=2'),
        );
    });

    it('shows the create button and the row actions by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(roles);

        await renderServer(
            <UserProvider user={createUser(['company.user.role.create', 'company.user.role.update'])}>
                <RoleIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/company/user/role/create');
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/company/user/role/4/update');
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
});
