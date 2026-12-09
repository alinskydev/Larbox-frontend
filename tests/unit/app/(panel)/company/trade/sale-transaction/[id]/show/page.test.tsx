import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleTransactionShowPage from '@/app/(panel)/company/trade/sale-transaction/[id]/show/page';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

describe('Company sale transaction show page', () => {
    it('requests the transaction and shows it', async () => {
        vi.mocked(get).mockResolvedValue({
            id: 4,
            sale_id: 1,
            type: 'refund',
            payment_type: 'cash',
            amount: 2800,
            created_at: '2026-12-09 10:00:00',
        });

        await renderServer(
            <SaleTransactionShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale-transaction/4');
        expect(screen.getByRole('heading', { name: 'Транзакция №:id' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/sale/1/show');
        expect(screen.getByText('refund')).toHaveClass('bg-red-100');
        expect(screen.getByText('cash')).toBeInTheDocument();
        expect(screen.getByText('2,800.00')).toBeInTheDocument();
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
    });
});
