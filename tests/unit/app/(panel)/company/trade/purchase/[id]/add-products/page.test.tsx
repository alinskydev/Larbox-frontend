import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import PurchaseAddProductsPage from '@/app/(panel)/company/trade/purchase/[id]/add-products/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

describe('Company purchase add products page', () => {
    it('sends the rows of the products and returns to the purchase', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.trade.purchase.add-products'])}>
                <PurchaseAddProductsPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Оприходование №1' })).toBeInTheDocument();
        expect(screen.getByLabelText('products.*.product_id')).toBeInTheDocument();

        await user.type(screen.getByLabelText('products.*.quantity'), '2');
        await user.type(screen.getByLabelText('products.*.purchase_price'), '1000');
        await user.type(screen.getByLabelText('products.*.sale_price'), '1500');
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/trade/purchase/1/show'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/trade/purchase/1/add-products',
            expect.any(FormData),
            expect.any(String),
        );

        const data = vi.mocked(sendRequest).mock.calls[0]?.[2];

        expect(data?.get('products.0.quantity')).toBe('2');
        expect(data?.get('products.0.purchase_price')).toBe('1000');
        expect(data?.get('products.0.sale_price')).toBe('1500');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(
            renderServer(
                <PurchaseAddProductsPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
