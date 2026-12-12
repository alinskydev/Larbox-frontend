import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import SaleCreatePage from '@/app/(panel)/company/trade/sale/create/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const enums = { Trade: { SaleTransactionPaymentType: { cash: 'Наличные', card: 'Карта' } } };

describe('Company sale create page', () => {
    it('sends the products and the payments and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <UserProvider user={createUser(['company.trade.sale.create'])}>
                    <SaleCreatePage />
                </UserProvider>
            </LocaleProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Новая продажа' })).toBeInTheDocument();
        expect(screen.getByLabelText('stock_id')).toBeInTheDocument();
        expect(screen.getByLabelText('products.*.product_id')).toBeInTheDocument();

        await user.type(screen.getByLabelText('products.*.quantity'), '2');
        await user.selectOptions(screen.getByLabelText('transactions.*.payment_type'), 'card');
        await user.type(screen.getByLabelText('transactions.*.amount'), '3000');
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/trade/sale'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/trade/sale',
            expect.any(FormData),
            expect.any(String),
        );

        const data = vi.mocked(sendRequest).mock.calls[0]?.[2];

        expect(data?.get('products.0.quantity')).toBe('2');
        expect(data?.get('transactions.0.payment_type')).toBe('card');
        expect(data?.get('transactions.0.amount')).toBe('3000');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<SaleCreatePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
