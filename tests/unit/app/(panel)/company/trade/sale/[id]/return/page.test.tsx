import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import SaleReturnPage from '@/app/(panel)/company/trade/sale/[id]/return/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';

const products = {
    data: [{ id: 7, product_snapshot: { id: 5, name: 'Milk', barcode: '0000000000001' } }],
    meta: { current_page: 1, last_page: 1, total: 1 },
};

describe('Company sale return page', () => {
    it('sends the returned products and returns to the sale', async () => {
        vi.mocked(get).mockResolvedValue(products);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.trade.sale.return'])}>
                <SaleReturnPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale-product', { 'filter.sale_id': '1' });
        expect(screen.getByRole('heading', { name: 'Продажа №:id' })).toBeInTheDocument();

        await userEvent.click(screen.getAllByRole('button', { name: 'Добавить' })[0]!);
        await userEvent.selectOptions(screen.getByLabelText('products.*.id'), 'Milk');
        await userEvent.type(screen.getByLabelText('products.*.quantity'), '1');
        await userEvent.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/trade/sale/1/show'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'company/trade/sale/1/return',
            expect.any(FormData),
            expect.any(String),
        );

        const data = vi.mocked(sendRequest).mock.calls[0]?.[2];

        expect(data?.get('products.0.id')).toBe('7');
        expect(data?.get('products.0.quantity')).toBe('1');
        expect(data?.has('transactions.0.amount')).toBe(false);
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(<SaleReturnPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
