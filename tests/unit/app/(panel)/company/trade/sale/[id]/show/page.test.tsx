import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleShowPage from '@/app/(panel)/company/trade/sale/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const sale = {
    id: 1,
    status: 'partially_cancelled',
    stock: { name: 'Main' },
    creator: { username: 'director@local.host' },
    created_at: '2026-12-09 10:00:00',
    updated_at: '2026-12-09 11:00:00',
};

const products = {
    data: [
        {
            id: 7,
            sale_price: 1400,
            sold_quantity: 2,
            returned_quantity: 1,
            product_snapshot: { id: 5, name: 'Milk', barcode: '0000000000001' },
        },
    ],
    meta: { current_page: 1, last_page: 1, total: 1 },
};

describe('Company sale show page', () => {
    it('requests the sale with its products and shows them', async () => {
        vi.mocked(get).mockResolvedValueOnce(sale).mockResolvedValueOnce(products);

        await renderServer(<SaleShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenNthCalledWith(1, 'company/trade/sale/1', { 'with[]': ['stock', 'creator.profile'] });
        expect(get).toHaveBeenNthCalledWith(2, 'company/trade/sale-product', { 'filter.sale_id': '1' });
        expect(screen.getByRole('heading', { name: 'Продажа №:id' })).toBeInTheDocument();
        expect(screen.getByText('partially_cancelled')).toBeInTheDocument();
        expect(screen.getByText('Main')).toBeInTheDocument();
        expect(screen.getByText('director@local.host')).toBeInTheDocument();
        expect(screen.getAllByRole('row')[1]).toHaveTextContent('Milk1,400.002.001.00');
        expect(screen.queryByRole('link', { name: 'Транзакции' })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Возврат' })).not.toBeInTheDocument();
    });

    it('shows the buttons by the permissions', async () => {
        vi.mocked(get).mockResolvedValueOnce(sale).mockResolvedValueOnce(products);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.trade.sale-transaction.index',
                    'company.trade.sale.return',
                    'company.trade.sale-product.show',
                ])}
            >
                <SaleShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Транзакции' })).toHaveAttribute(
            'href',
            '/company/trade/sale-transaction?filter.sale_id=1',
        );
        expect(screen.getByRole('link', { name: 'Возврат' })).toHaveAttribute('href', '/company/trade/sale/1/return');
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/sale-product/7/show');
    });
});
