import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleShowPage from '@/app/(panel)/company/trade/sale/[id]/show/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const enums = { Trade: { SaleStatus: { partially_cancelled: 'Частично отменено' } } };

const sale = {
    id: 1,
    status: 'partially_cancelled',
    stock: { name: 'Main' },
    creator: { username: 'director@local.host' },
    created_at: '2026-12-09 10:00:00',
    updated_at: '2026-12-09 11:00:00',
    products: [
        {
            id: 7,
            sale_price: 1400,
            sold_quantity: 2,
            returned_quantity: 1,
            product_snapshot: { id: 5, name: 'Milk', full_name: 'Milk 1 L', barcode: '0000000000001' },
        },
    ],
};

describe('Company sale show page', () => {
    it('requests the sale with its products and shows them', async () => {
        vi.mocked(get).mockResolvedValue(sale);

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <SaleShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale/1', {
            'with[]': ['stock', 'creator.profile', 'products.product'],
        });
        expect(screen.getByRole('heading', { name: 'Продажа №1' })).toBeInTheDocument();
        expect(screen.getByText('Частично отменено')).toBeInTheDocument();
        expect(screen.getByText('Main')).toBeInTheDocument();
        expect(screen.getByText('director@local.host')).toBeInTheDocument();
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['7', 'Milk 1 L', '1,400.00', '2.00', '1.00', '']);
        expect(screen.queryByRole('link', { name: 'Транзакции' })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Возврат' })).not.toBeInTheDocument();
    });

    it('shows an empty table of a sale without products', async () => {
        vi.mocked(get).mockResolvedValue({ ...sale, products: undefined });

        await renderServer(<SaleShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(screen.getByText('Ничего не найдено')).toBeInTheDocument();
    });

    it('shows the buttons by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(sale);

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
