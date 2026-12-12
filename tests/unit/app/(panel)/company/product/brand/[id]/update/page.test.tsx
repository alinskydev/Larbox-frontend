import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import BrandUpdatePage from '@/app/(panel)/company/product/brand/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const brand = { id: 1, name: 'Brand 1', image_thumbs: [], seo_meta_as_array: { ru: [], en: [], uz: [] } };

describe('Company brand update page', () => {
    it('fills the form and saves the brand', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(brand);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.brand.update'])}>
                <BrandUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/product/brand/1');
        expect(screen.getByRole('heading', { name: 'Brand 1' })).toBeInTheDocument();
        expect(screen.getByLabelText('name')).toHaveValue('Brand 1');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/brand'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/product/brand/1',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(brand);

        await expect(
            renderServer(<BrandUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
