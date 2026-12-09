import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EmployeeShowPage from '@/app/(panel)/company/user/employee/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const employee = {
    id: 4,
    username: 'employee_1@local.host',
    phone: '998030000001',
    created_at: '2026-12-09 10:00:00',
    profile: { first_name: 'Ali', last_name: 'Valiev', position: 'Manager' },
    company: { name: 'Larbox' },
    roles: [{ name: 'Employee 1' }],
};

describe('Company employee show page', () => {
    it('requests the employee with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue(employee);

        await renderServer(
            <EmployeeShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/user/employee/4', { 'with[]': ['profile', 'company', 'roles'] });
        expect(screen.getByRole('heading', { name: 'employee_1@local.host' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '998030000001' })).toHaveAttribute('href', 'tel:+998030000001');
        expect(screen.getByText('Larbox')).toBeInTheDocument();
        expect(screen.getByText('Ali')).toBeInTheDocument();
        expect(screen.getByText('Employee 1')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(employee);

        await renderServer(
            <UserProvider user={createUser(['company.user.employee.update'])}>
                <EmployeeShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/user/employee/4/update',
        );
    });
});
