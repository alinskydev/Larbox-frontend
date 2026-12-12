import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserShowPage from '@/app/(panel)/admin/user/user/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const userRecord = {
    id: 4,
    username: 'employee_1@local.host',
    phone: '998030000001',
    type: 'company_employee',
    created_at: '2026-12-09 10:00:00',
    profile: { first_name: 'Ali', last_name: 'Valiev', position: 'Manager' },
    company: { name: 'Larbox' },
    roles: [{ name: 'Employee 1' }],
    responsible_companies: [{ name: 'Larbox Market' }],
};

describe('Admin user show page', () => {
    it('requests the user with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue(userRecord);

        await renderServer(<UserShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('admin/user/user/4', {
            'with[]': ['profile', 'company', 'roles', 'responsible_companies'],
        });
        expect(screen.getByRole('heading', { name: 'employee_1@local.host' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '998030000001' })).toHaveAttribute('href', 'tel:+998030000001');
        expect(screen.getByText('company_employee')).toBeInTheDocument();
        expect(screen.getByText('Larbox')).toBeInTheDocument();
        expect(screen.getByText('Valiev')).toBeInTheDocument();
        expect(screen.getByText('Manager')).toBeInTheDocument();
        expect(screen.getByText('Employee 1')).toBeInTheDocument();
        expect(screen.getByText('Larbox Market')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Войти под пользователем' })).not.toBeInTheDocument();
    });

    it('shows the actions to the superadmin', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(userRecord);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <UserShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute('href', '/admin/user/user/4/update');

        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: { token: '2|token' } });

        await user.click(screen.getByRole('button', { name: 'Войти под пользователем' }));

        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/user/user/4/auth-as',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('does not offer to sign in as an admin', async () => {
        vi.mocked(get).mockResolvedValue({ ...userRecord, type: 'admin' });

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <UserShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.queryByRole('button', { name: 'Войти под пользователем' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Изменить' })).toBeInTheDocument();
    });
});
