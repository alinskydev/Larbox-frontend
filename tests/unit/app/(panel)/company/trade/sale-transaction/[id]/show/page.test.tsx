import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleTransactionShowPage from '@/app/(panel)/company/trade/sale-transaction/[id]/show/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

const enums = {
    'Trade': {
        'SaleTransactionType': { 'refund': 'Возврат' },
        'SaleTransactionPaymentType': { 'cash': 'Наличные' },
    },
};

const transaction = {
    id: 4,
    sale_id: 1,
    type: 'refund',
    payment_type: 'cash',
    amount: 2800,
    created_at: '2026-12-09 10:00:00',
};

describe('Company sale transaction show page', () => {
    it('requests the transaction and shows it', async () => {
        vi.mocked(get).mockResolvedValue(transaction);

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <SaleTransactionShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale-transaction/4');
        expect(screen.getByRole('heading', { name: 'Транзакция №4' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/sale/1/show');
        expect(screen.getByText('Возврат')).toHaveClass('bg-red-100');
        expect(screen.getByText('Наличные')).toBeInTheDocument();
        expect(screen.getByText('2,800.00')).toBeInTheDocument();
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
    });
});
