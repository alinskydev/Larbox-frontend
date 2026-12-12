import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import EmployeeUpdatePage from '@/app/(panel)/company/user/employee/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const employee = {
    id: 4,
    username: 'employee_1@local.host',
    profile: { first_name: 'Ali' },
    roles: [{ id: 4, name: 'Employee 1' }],
    updated_at: '2026-12-09 10:00:00',
};

describe('Company employee update page', () => {
    it('fills the form and saves the employee', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(employee);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.user.employee.update'])}>
                <EmployeeUpdatePage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/user/employee/4', { 'with[]': ['profile', 'roles'] });
        expect(screen.getByLabelText('profile.first_name')).toHaveValue('Ali');
        expect(screen.getByRole('button', { name: 'Employee 1 ×' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/user/employee'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/user/employee/4',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('updated_at')).toBe('2026-12-09 10:00:00');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(employee);

        await expect(
            renderServer(
                <EmployeeUpdatePage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
