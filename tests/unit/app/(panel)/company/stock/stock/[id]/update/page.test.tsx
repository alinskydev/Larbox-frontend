import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import StockUpdatePage from '@/app/(panel)/company/stock/stock/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const stock = { id: 1, name: 'Main', updated_at: '2026-12-09 10:00:00' };

describe('Company stock update page', () => {
    it('fills the form and saves the stock', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(stock);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.stock.stock.update'])}>
                <StockUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/stock/stock/1');
        expect(screen.getByRole('heading', { name: 'Main' })).toBeInTheDocument();
        expect(screen.getByLabelText('name')).toHaveValue('Main');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/stock/stock'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/stock/stock/1',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('updated_at')).toBe('2026-12-09 10:00:00');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(stock);

        await expect(
            renderServer(<StockUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
