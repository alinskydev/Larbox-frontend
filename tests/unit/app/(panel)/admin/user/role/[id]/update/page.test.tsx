import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RoleUpdatePage from '@/app/(panel)/admin/user/role/[id]/update/page';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const role = {
    id: 1,
    name: 'Admin 1',
    type: 'admin',
    routes: ['admin.company.company.index'],
    updated_at: '2026-12-09 10:00:00',
};

describe('Admin role update page', () => {
    it('fills the form with the routes of the role and saves it', async () => {
        const user = userEvent.setup();
        vi.mocked(get)
            .mockResolvedValueOnce(role)
            .mockResolvedValueOnce({ admin: { company: { company: { index: 'admin.company.company.index' } } } });
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(<RoleUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('admin/user/role/1');
        expect(get).toHaveBeenCalledWith('admin/user/role/available-routes');
        expect(screen.getByLabelText('name')).toHaveValue('Admin 1');
        expect(screen.getByRole('checkbox', { name: 'index' })).toBeChecked();
        expect(screen.queryByLabelText('type')).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/user/role'));
        expect(sendRequest).toHaveBeenCalledWith('PUT', 'admin/user/role/1', expect.any(FormData), expect.any(String));
    });
});
