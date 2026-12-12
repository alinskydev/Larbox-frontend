import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import CategoryMovePage from '@/app/(panel)/company/product/category/move/page';
import UserProvider from '@/components/providers/UserProvider';
import { searchRecords, sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

describe('Company category move page', () => {
    it('moves the chosen category and returns to the tree', async () => {
        const user = userEvent.setup();
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 3, name: 'Boots' }] });
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.category.move'])}>
                <CategoryMovePage />
            </UserProvider>,
        );

        await user.click(screen.getByLabelText('source_id'));
        await user.click(await screen.findByRole('option', { name: 'Boots' }));
        await user.selectOptions(screen.getByLabelText('position'), 'Внутрь категории');
        await user.click(screen.getByRole('button', { name: 'Переместить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/category/tree'));
        expect(searchRecords).toHaveBeenCalledWith('common/record/product_category_list', 'value', {}, '', 1, 'value');
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'company/product/category/move',
            expect.any(FormData),
            expect.any(String),
        );
        expect(Object.fromEntries(vi.mocked(sendRequest).mock.calls[0]![2])).toMatchObject({
            source_id: '3',
            position: 'into',
        });
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<CategoryMovePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
