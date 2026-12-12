import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RoleCreatePage from '@/app/(panel)/admin/user/role/create/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('Admin role create page', () => {
    it('shows the routes of the chosen type and creates the role with the checked ones', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue({ admin: { company: { company: { index: 'admin.company.company.index' } } } });
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={{ User: { UserType: { admin: 'Администратор' } } }}>
                <RoleCreatePage />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('admin/user/role/available-routes');
        expect(screen.getByRole('heading', { name: 'Новая роль' })).toBeInTheDocument();

        await user.selectOptions(screen.getByLabelText('type'), 'admin');
        await user.click(screen.getByRole('checkbox', { name: 'index' }));
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/user/role'));
        expect(sendRequest).toHaveBeenCalledWith('POST', 'admin/user/role', expect.any(FormData), expect.any(String));
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('type')).toBe('admin');
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].getAll('routes[]')).toEqual(['admin.company.company.index']);
    });
});
