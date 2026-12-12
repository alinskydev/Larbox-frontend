import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import UserInputs from '@/app/(panel)/admin/user/user/_components/UserInputs';
import FormScope from '@/components/form/FormScope';
import { searchRecords } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const userRecord = {
    username: 'admin_2@local.host',
    phone: '998010000002',
    profile: { first_name: 'Ali', last_name: 'Valiev', position: 'Manager' },
    roles: [{ id: 1, name: 'Admin 1' }],
    responsible_companies: [{ id: 2, name: 'Larbox' }],
};

describe('UserInputs', () => {
    it('fills the fields of the admin from the user without requests', () => {
        render(
            <FormScope record={userRecord}>
                <UserInputs type="admin" />
            </FormScope>,
        );

        expect(screen.getByLabelText('username')).toHaveValue('admin_2@local.host');
        expect(screen.getByLabelText('profile.last_name')).toHaveValue('Valiev');
        expect(screen.getByLabelText('profile.position')).toHaveValue('Manager');
        expect(screen.getByRole('button', { name: 'Admin 1 ×' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Larbox ×' })).toBeInTheDocument();
        expect(searchRecords).not.toHaveBeenCalled();
    });

    it('searches the roles of the user type and hides the companies from a company user', async () => {
        const user = userEvent.setup();
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [] });

        render(<UserInputs type="company_director" />);

        await user.click(screen.getByLabelText('roles'));

        await waitFor(() =>
            expect(searchRecords).toHaveBeenCalledWith(
                'common/record/user_role',
                'value',
                { 'filter.type': 'company_director' },
                '',
                1,
                'value',
            ),
        );
        expect(screen.queryByLabelText('responsible_companies')).not.toBeInTheDocument();
    });
});
