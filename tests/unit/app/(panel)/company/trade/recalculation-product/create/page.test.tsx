import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import RecalculationProductCreatePage from '@/app/(panel)/company/trade/recalculation-product/create/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

describe('Company recalculation product create page', () => {
    it('creates the recalculation and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.trade.recalculation-product.create'])}>
                <RecalculationProductCreatePage />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Новая переоценка' })).toBeInTheDocument();
        expect(screen.getByLabelText('product_id')).toBeInTheDocument();

        await user.type(screen.getByLabelText('price'), '1500');
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/trade/recalculation-product'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/trade/recalculation-product',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('price')).toBe('1500');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<RecalculationProductCreatePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
