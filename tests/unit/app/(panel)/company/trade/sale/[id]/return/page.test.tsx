import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import SaleReturnPage from '@/app/(panel)/company/trade/sale/[id]/return/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const sale = {
    id: 1,
    products: [
        { id: 7, product_snapshot: { id: 5, name: 'Milk', full_name: 'Milk 1 L', barcode: '0000000000001' } },
        { id: 8, product_snapshot: { id: 6, name: 'Bread', full_name: 'Bread White', barcode: '0000000000002' } },
    ],
};

describe('Company sale return page', () => {
    it('sends the returned products and returns to the sale', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(sale);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.trade.sale.return'])}>
                <SaleReturnPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale/1', { 'with[]': ['products.product'] });
        expect(screen.getByRole('heading', { name: 'Продажа №1' })).toBeInTheDocument();

        await user.click(screen.getAllByRole('button', { name: 'Добавить' })[0]!);
        await user.selectOptions(screen.getByLabelText('products.*.id'), 'Bread White');
        await user.type(screen.getByLabelText('products.*.quantity'), '1');
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/trade/sale/1/show'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'company/trade/sale/1/return',
            expect.any(FormData),
            expect.any(String),
        );

        const data = vi.mocked(sendRequest).mock.calls[0]?.[2];

        expect(data?.get('products.0.id')).toBe('8');
        expect(data?.get('products.0.quantity')).toBe('1');
        expect(data?.has('transactions.0.amount')).toBe(false);
    });

    it('offers no products of a sale without products', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue({ id: 1 });

        await renderServer(
            <UserProvider user={createUser(['company.trade.sale.return'])}>
                <SaleReturnPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        await user.click(screen.getAllByRole('button', { name: 'Добавить' })[0]!);

        expect(
            within(screen.getByLabelText('products.*.id'))
                .getAllByRole('option')
                .map(({ textContent }) => textContent),
        ).toEqual(['Не выбрано']);
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(sale);

        await expect(
            renderServer(<SaleReturnPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
