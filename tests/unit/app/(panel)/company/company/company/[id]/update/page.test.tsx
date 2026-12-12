import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import CompanyUpdatePage from '@/app/(panel)/company/company/company/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const company = {
    id: 1,
    name: 'Larbox',
    address: 'Tashkent',
    credential: { telegram_chats: [{ name: 'Main', chat_id: 123 }] },
};

describe('Company update page', () => {
    it('fills the form and saves the company', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(company);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.company.company.update'])}>
                <CompanyUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/company/company/1', { 'with[]': ['credential'] });
        expect(screen.getByLabelText('address')).toHaveValue('Tashkent');
        expect(screen.getByLabelText('credential.telegram_chats.*.name')).toHaveValue('Main');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/company/company'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/company/company/1',
            expect.any(FormData),
            expect.any(String),
        );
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
