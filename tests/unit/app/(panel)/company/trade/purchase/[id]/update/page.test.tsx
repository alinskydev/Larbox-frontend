import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import PurchaseUpdatePage from '@/app/(panel)/company/trade/purchase/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const purchase = { id: 1, stock_id: 2, stock: { id: 2, name: 'Main' }, updated_at: '2026-12-09 10:00:00' };

describe('Company purchase update page', () => {
    it('fills the form and saves the purchase', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(purchase);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.trade.purchase.update'])}>
                <PurchaseUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/purchase/1', { 'with[]': ['stock'] });
        expect(screen.getByRole('heading', { name: 'Оприходование №1' })).toBeInTheDocument();
        expect(screen.getByLabelText('stock_id')).toHaveAttribute('placeholder', 'Main');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/trade/purchase'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/trade/purchase/1',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('stock_id')).toBe('2');
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('updated_at')).toBe('2026-12-09 10:00:00');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(purchase);

        await expect(
            renderServer(
                <PurchaseUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
