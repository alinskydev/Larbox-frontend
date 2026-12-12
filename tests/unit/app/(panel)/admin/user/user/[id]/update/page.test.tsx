import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import UserUpdatePage from '@/app/(panel)/admin/user/user/[id]/update/page';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const userRecord = {
    id: 4,
    username: 'employee_1@local.host',
    type: 'company_employee',
    profile: { first_name: 'Ali' },
    roles: [{ id: 4, name: 'Employee 1' }],
    updated_at: '2026-12-09 10:00:00',
};

describe('Admin user update page', () => {
    it('fills the form and saves the user', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(userRecord);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(<UserUpdatePage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('admin/user/user/4', {
            'with[]': ['profile', 'roles', 'responsible_companies'],
        });
        expect(screen.getByRole('heading', { name: 'employee_1@local.host' })).toBeInTheDocument();
        expect(screen.getByLabelText('profile.first_name')).toHaveValue('Ali');
        expect(screen.getByRole('button', { name: 'Employee 1 ×' })).toBeInTheDocument();
        expect(screen.queryByLabelText('responsible_companies')).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/user/user'));
        expect(sendRequest).toHaveBeenCalledWith('PUT', 'admin/user/user/4', expect.any(FormData), expect.any(String));
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('updated_at')).toBe('2026-12-09 10:00:00');
    });
});
