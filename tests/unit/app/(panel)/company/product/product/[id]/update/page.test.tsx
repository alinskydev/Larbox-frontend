import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import ProductUpdatePage from '@/app/(panel)/company/product/product/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const product = { id: 1, name: 'Product 1', full_name: 'Product 1 | Red', image_list_thumbs: [], options: [] };

describe('Company product update page', () => {
    it('fills the form and saves the product with the parent disabled', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(product);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.product.update'])}>
                <ProductUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/product/product/1', {
            'with[]': ['parent', 'category.ancestors', 'brand', 'options'],
        });
        expect(screen.getByRole('heading', { name: 'Product 1 | Red' })).toBeInTheDocument();
        expect(screen.getByLabelText('name')).toHaveValue('Product 1');
        expect(screen.getByLabelText('parent_id')).toBeDisabled();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/product'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/product/product/1',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(product);

        await expect(
            renderServer(
                <ProductUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
