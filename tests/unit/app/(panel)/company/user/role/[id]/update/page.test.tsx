import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RoleUpdatePage from '@/app/(panel)/company/user/role/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const role = {
    id: 4,
    name: 'Employee 1',
    routes: ['company.product.product.index'],
    updated_at: '2026-12-09 10:00:00',
};

const routes = { company: { product: { product: { index: 'company.product.product.index' } } } };

describe('Company role update page', () => {
    it('fills the form with the routes of the role and saves it', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValueOnce(role).mockResolvedValueOnce(routes);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.user.role.update'])}>
                <RoleUpdatePage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/user/role/4');
        expect(get).toHaveBeenCalledWith('company/user/role/available-routes');
        expect(screen.getByLabelText('name')).toHaveValue('Employee 1');
        expect(screen.getByRole('checkbox', { name: 'index' })).toBeChecked();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/user/role'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/user/role/4',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValueOnce(role).mockResolvedValueOnce(routes);

        await expect(
            renderServer(<RoleUpdatePage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
