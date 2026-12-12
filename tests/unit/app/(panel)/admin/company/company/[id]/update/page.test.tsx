import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import CompanyUpdatePage from '@/app/(panel)/admin/company/company/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const company = {
    id: 1,
    name: 'Larbox',
    parent_id: 2,
    parent: { id: 2, name: 'Holding' },
    director: { username: 'director@local.host', roles: [] },
    updated_at: '2026-12-09 10:00:00',
};

describe('Admin company update page', () => {
    it('fills the form, disables the parent company and saves the company', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(company);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['admin.company.company.update'])}>
                <CompanyUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('admin/company/company/1', {
            'with[]': ['parent', 'subscription', 'credential', 'director.roles'],
        });
        expect(screen.getByLabelText('name')).toHaveValue('Larbox');
        expect(screen.getByLabelText('parent_id')).toBeDisabled();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/company/company'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'admin/company/company/1',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('updated_at')).toBe('2026-12-09 10:00:00');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(company);

        await expect(
            renderServer(
                <CompanyUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
