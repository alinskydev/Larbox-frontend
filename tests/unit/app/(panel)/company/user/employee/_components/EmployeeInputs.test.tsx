import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import EmployeeInputs from '@/app/(panel)/company/user/employee/_components/EmployeeInputs';
import FormScope from '@/components/form/FormScope';
import { searchRecords } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('EmployeeInputs', () => {
    it('fills the fields from the employee without requests', () => {
        render(
            <FormScope
                record={{
                    username: 'employee_1@local.host',
                    profile: { last_name: 'Valiev', position: 'Manager' },
                    roles: [{ id: 4, name: 'Employee 1' }],
                }}
            >
                <EmployeeInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('username')).toHaveValue('employee_1@local.host');
        expect(screen.getByLabelText('profile.last_name')).toHaveValue('Valiev');
        expect(screen.getByLabelText('profile.position')).toHaveValue('Manager');
        expect(screen.getByRole('button', { name: 'Employee 1 ×' })).toBeInTheDocument();
        expect(searchRecords).not.toHaveBeenCalled();
    });

    it('searches only the employee roles', async () => {
        const user = userEvent.setup();
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [] });

        render(<EmployeeInputs />);

        await user.click(screen.getByLabelText('roles'));

        await waitFor(() =>
            expect(searchRecords).toHaveBeenCalledWith(
                'common/record/user_role',
                'value',
                { 'filter.type': 'company_employee' },
                '',
                1,
                'value',
            ),
        );
    });
});
