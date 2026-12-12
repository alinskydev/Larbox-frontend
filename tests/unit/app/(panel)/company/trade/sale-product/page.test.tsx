import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleProductIndexPage from '@/app/(panel)/company/trade/sale-product/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const products = {
    data: [
        {
            id: 7,
            sale_id: 1,
            purchase_price: 1000,
            sale_price: 1400,
            sold_quantity: 2,
            returned_quantity: 0,
            product_snapshot: { id: 5, name: 'Milk', full_name: 'Milk 1 L', barcode: '0000000000001' },
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company sale product index page', () => {
    it('requests the products of the sales by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <SaleProductIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.sale_id': '1' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale-product', { 'filter.sale_id': '1' });
        expect(screen.getByLabelText('sale_id')).toHaveValue(1);
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/company/trade/sale-product');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['7', '1', 'Milk 1 L', '1,000.00', '1,400.00', '2.00', '0.00', '']);
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/sale/1/show');
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.sale_id=1&page=2'),
        );
    });

    it('shows the row action by the permission', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <UserProvider user={createUser(['company.trade.sale-product.show'])}>
                <SaleProductIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/sale-product/7/show');
    });
});
