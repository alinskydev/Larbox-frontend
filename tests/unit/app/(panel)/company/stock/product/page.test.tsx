import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StockProductIndexPage from '@/app/(panel)/company/stock/product/page';
import UserProvider from '@/components/providers/UserProvider';
import { searchRecords } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const products = {
    data: [
        {
            id: 1,
            batch_id: 3,
            purchase_price: 1000,
            quantity: 1.2,
            stock: { name: 'Main' },
            product: { full_name: 'Milk' },
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company stock product index page', () => {
    it('requests the balances by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(products);
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 1, name: 'Main' }] });

        await renderServer(
            <StockProductIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.stock_id': '1' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/stock/product', {
            'filter.stock_id': '1',
            'with[]': ['stock', 'product'],
        });
        await waitFor(() => expect(screen.getByLabelText('stock_id')).toHaveAttribute('placeholder', 'Main'));
        expect(searchRecords).toHaveBeenCalledWith(
            'common/record/stock',
            'value',
            { 'filter.id': ['1'] },
            undefined,
            undefined,
            'value',
        );
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/company/stock/product');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Main', 'Milk', '3', '1,000.00', '1.20', '']);
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.stock_id=1&page=2'),
        );
    });

    it('shows the row action by the permission', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <UserProvider user={createUser(['company.stock.product.show'])}>
                <StockProductIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/stock/product/1/show');
    });
});
