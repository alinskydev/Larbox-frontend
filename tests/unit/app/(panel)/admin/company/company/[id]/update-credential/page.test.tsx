import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import CompanyUpdateCredentialPage from '@/app/(panel)/admin/company/company/[id]/update-credential/page';
import { renderServer } from '@tests/unit/server';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';

describe('Admin company update credential page', () => {
    it('keeps the saved password and sends the credential', async () => {
        vi.mocked(get).mockResolvedValue({
            id: 1,
            name: 'Larbox',
            credential: { telegram_chats: [], store: { username: 'store@local.host', password: true } },
        });
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <CompanyUpdateCredentialPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('admin/company/company/1', { 'with[]': ['credential'] });
        expect(screen.getByLabelText('credential.store.username')).toHaveValue('store@local.host');
        expect(screen.getByLabelText('credential.store.new_password')).toHaveAttribute('data-skip-empty');

        await userEvent.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/company/company/1/show'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/company/company/1/update-credential',
            expect.any(FormData),
            expect.any(String),
        );
    });
});
