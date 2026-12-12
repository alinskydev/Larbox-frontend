import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import ProductCreatePage from '@/app/(panel)/company/product/product/create/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('Company product create page', () => {
    it('creates the product and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.product.create'])}>
                <ProductCreatePage />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Новый товар' })).toBeInTheDocument();
        expect(screen.getByLabelText('parent_id')).toBeEnabled();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/product'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/product/product',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<ProductCreatePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
