import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleProductShowPage from '@/app/(panel)/company/trade/sale-product/[id]/show/page';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

describe('Company sale product show page', () => {
    it('requests the product of the sale and shows it with its snapshot', async () => {
        vi.mocked(get).mockResolvedValue({
            id: 7,
            sale_id: 1,
            batch_id: 3,
            purchase_price: 1000,
            sale_price: 1400,
            sold_quantity: 2,
            returned_quantity: 1,
            product_snapshot: { id: 5, name: 'Milk', barcode: '0000000000001' },
        });

        await renderServer(
            <SaleProductShowPage params={Promise.resolve({ id: '7' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale-product/7');
        expect(screen.getByRole('heading', { name: 'Товар продажи №:id' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/sale/1/show');
        expect(screen.getByText('Milk')).toBeInTheDocument();
        expect(screen.getByText('0000000000001')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText('1,000.00')).toBeInTheDocument();
        expect(screen.getByText('1,400.00')).toBeInTheDocument();
        expect(screen.getByText('2.00')).toBeInTheDocument();
        expect(screen.getByText('1.00')).toBeInTheDocument();
    });
});
