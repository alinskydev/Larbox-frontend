import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StockProductShowPage from '@/app/(panel)/company/stock/product/[id]/show/page';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';

const product = {
    id: 1,
    batch_id: 3,
    purchase_price: 1000,
    quantity: 1.2,
    stock: { name: 'Main' },
    product: { full_name: 'Milk' },
};

describe('Company stock product show page', () => {
    it('requests the balance with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue(product);

        await renderServer(
            <StockProductShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/stock/product/1', { 'with[]': ['stock', 'product'] });
        expect(screen.getByRole('heading', { name: 'Остаток №1' })).toBeInTheDocument();
        expect(screen.getByText('Main')).toBeInTheDocument();
        expect(screen.getByText('Milk')).toBeInTheDocument();
        expect(screen.getByText('1,000.00')).toBeInTheDocument();
        expect(screen.getByText('1.20')).toBeInTheDocument();
    });
});
