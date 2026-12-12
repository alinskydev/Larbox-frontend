import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import CategoryUpdatePage from '@/app/(panel)/company/product/category/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const category = { id: 3, name: { ru: 'Ботинки', en: 'Boots', uz: 'Botinkalar' }, localized_name: 'Boots' };

describe('Company category update page', () => {
    it('fills the form and saves the category', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(category);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.category.update'])}>
                <CategoryUpdatePage params={Promise.resolve({ id: '3' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/product/category/3');
        expect(screen.getByRole('heading', { name: 'Boots' })).toBeInTheDocument();
        expect(screen.getByLabelText('name (RU)')).toHaveValue('Ботинки');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/category'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/product/category/3',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(category);

        await expect(
            renderServer(
                <CategoryUpdatePage params={Promise.resolve({ id: '3' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
