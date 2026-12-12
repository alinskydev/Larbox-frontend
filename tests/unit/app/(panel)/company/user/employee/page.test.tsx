import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EmployeeIndexPage from '@/app/(panel)/company/user/employee/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const employees = {
    data: [
        {
            id: 4,
            username: 'employee_1@local.host',
            phone: '998030000001',
            profile: { full_name: 'Valiev Ali', position: 'Manager' },
            company: { name: 'Larbox' },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company employee index page', () => {
    it('requests the employees by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(employees);

        await renderServer(
            <EmployeeIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.full_name': 'Vali' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/user/employee', {
            'filter.full_name': 'Vali',
            'with[]': ['profile', 'company'],
        });
        expect(screen.getByLabelText('full_name')).toHaveValue('Vali');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual([
            '4',
            'employee_1@local.host',
            'Valiev Ali',
            'Manager',
            '998030000001',
            'Larbox',
            '09.12.2026 10:00:00',
            '',
        ]);
        expect(screen.getByRole('link', { name: '998030000001' })).toHaveAttribute('href', 'tel:+998030000001');
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.full_name=Vali&page=2'),
        );
    });

    it('shows the create button, the deleted filter and the row actions by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(employees);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.user.employee.create',
                    'company.user.employee.show',
                    'company.user.employee.restore',
                ])}
            >
                <EmployeeIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/company/user/employee/create');
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/user/employee/4/show');
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
});
