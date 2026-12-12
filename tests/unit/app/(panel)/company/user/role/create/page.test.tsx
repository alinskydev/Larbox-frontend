import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RoleCreatePage from '@/app/(panel)/company/user/role/create/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const routes = { company: { product: { product: { index: 'company.product.product.index' } } } };

describe('Company role create page', () => {
    it('shows the available routes and creates the role', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(routes);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.user.role.create'])}>
                <RoleCreatePage />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/user/role/available-routes');
        expect(screen.getByRole('heading', { name: 'Новая роль' })).toBeInTheDocument();

        await user.click(screen.getByRole('checkbox', { name: 'index' }));
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/user/role'));
        expect(sendRequest).toHaveBeenCalledWith('POST', 'company/user/role', expect.any(FormData), expect.any(String));
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].getAll('routes[]')).toEqual(['company.product.product.index']);
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(routes);

        await expect(renderServer(<RoleCreatePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
