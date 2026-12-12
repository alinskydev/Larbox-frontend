import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import PurchaseProductIndexPage from '@/app/(panel)/company/trade/purchase-product/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const products = {
    data: [
        { id: 3, purchase_id: 1, quantity: 2, purchase_price: 1000, sale_price: 1500, product: { full_name: 'Milk' } },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company purchase product index page', () => {
    it('requests the products of the purchases by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <PurchaseProductIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.purchase_id': '1' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/purchase-product', {
            'filter.purchase_id': '1',
            'with[]': ['product'],
        });
        expect(screen.getByLabelText('purchase_id')).toHaveValue(1);
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute(
            'href',
            '/company/trade/purchase-product',
        );
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['3', '1', 'Milk', '2.00', '1,000.00', '1,500.00', '']);
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/purchase/1/show');
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.purchase_id=1&page=2'),
        );
    });

    it('shows the row action by the permission', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <UserProvider user={createUser(['company.trade.purchase-product.show'])}>
                <PurchaseProductIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/purchase-product/3/show');
    });
});
