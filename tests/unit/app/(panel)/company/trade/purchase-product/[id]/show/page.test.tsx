import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import PurchaseProductShowPage from '@/app/(panel)/company/trade/purchase-product/[id]/show/page';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

describe('Company purchase product show page', () => {
    it('requests the product of the purchase and shows it', async () => {
        vi.mocked(get).mockResolvedValue({
            id: 3,
            purchase_id: 1,
            quantity: 2,
            purchase_price: 1000,
            sale_price: 1500,
            product: { full_name: 'Milk' },
        });

        await renderServer(
            <PurchaseProductShowPage params={Promise.resolve({ id: '3' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/purchase-product/3', { 'with[]': ['product'] });
        expect(screen.getByRole('heading', { name: 'Товар оприходования №:id' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/purchase/1/show');
        expect(screen.getByText('Milk')).toBeInTheDocument();
        expect(screen.getByText('2.00')).toBeInTheDocument();
        expect(screen.getByText('1,000.00')).toBeInTheDocument();
        expect(screen.getByText('1,500.00')).toBeInTheDocument();
    });
});
