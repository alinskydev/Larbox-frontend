import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleTransactionIndexPage from '@/app/(panel)/company/trade/sale-transaction/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const enums = {
    Trade: {
        SaleTransactionType: { payment: 'Оплата', refund: 'Возврат' },
        SaleTransactionPaymentType: { cash: 'Наличные', card: 'Карта' },
    },
};

const transactions = {
    data: [
        { id: 4, sale_id: 1, type: 'refund', payment_type: 'cash', amount: 2800, created_at: '2026-12-09 10:00:00' },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company sale transaction index page', () => {
    it('requests the transactions by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(transactions);

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <SaleTransactionIndexPage
                    params={Promise.resolve({ id: '' })}
                    searchParams={Promise.resolve({ 'filter.sale_id': '1', 'filter.payment_type': 'cash' })}
                />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale-transaction', {
            'filter.sale_id': '1',
            'filter.payment_type': 'cash',
        });
        expect(screen.getByLabelText('sale_id')).toHaveValue(1);
        expect(screen.getByLabelText('type')).toHaveValue('');
        expect(screen.getByLabelText('payment_type')).toHaveValue('cash');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute(
            'href',
            '/company/trade/sale-transaction',
        );
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['4', '1', 'Возврат', 'Наличные', '2,800.00', '09.12.2026 10:00:00', '']);
        expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/company/trade/sale/1/show');
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.sale_id=1&filter.payment_type=cash&page=2'),
        );
    });

    it('shows the row action by the permission', async () => {
        vi.mocked(get).mockResolvedValue(transactions);

        await renderServer(
            <UserProvider user={createUser(['company.trade.sale-transaction.show'])}>
                <SaleTransactionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/sale-transaction/4/show');
    });
});
