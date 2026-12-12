import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SubscriptionUpdatePage from '@/app/(panel)/admin/company/subscription/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const subscription = { id: 1, name: 'Premium', description: 'For big companies', record_limits: {} };

describe('Admin subscription update page', () => {
    it('fills the form and saves the subscription', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(subscription);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['admin.company.subscription.update'])}>
                <SubscriptionUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('admin/company/subscription/1');
        expect(screen.getByLabelText('name')).toHaveValue('Premium');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/company/subscription'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'admin/company/subscription/1',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(subscription);

        await expect(
            renderServer(
                <SubscriptionUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
