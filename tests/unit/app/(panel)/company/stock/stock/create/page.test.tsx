import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import StockCreatePage from '@/app/(panel)/company/stock/stock/create/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('Company stock create page', () => {
    it('creates the stock and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.stock.stock.create'])}>
                <StockCreatePage />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Новый склад' })).toBeInTheDocument();

        await user.type(screen.getByLabelText('name'), 'Main');
        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/stock/stock'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/stock/stock',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('name')).toBe('Main');
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<StockCreatePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
