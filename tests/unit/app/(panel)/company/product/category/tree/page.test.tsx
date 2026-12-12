import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CategoryTreePage from '@/app/(panel)/company/product/category/tree/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const categories = [{ id: 2, localized_name: 'Shoes', children: [{ id: 3, localized_name: 'Boots', children: [] }] }];

describe('Company category tree page', () => {
    it('requests the tree and shows the categories', async () => {
        vi.mocked(get).mockResolvedValue(categories);

        await renderServer(<CategoryTreePage />);

        expect(get).toHaveBeenCalledWith('company/product/category/tree');
        expect(screen.getByRole('heading', { name: 'Дерево категорий' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Boots' })).toHaveAttribute('href', '/company/product/category/3/show');
        expect(screen.queryByRole('link', { name: 'Переместить' })).not.toBeInTheDocument();
    });

    it('shows the move button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(categories);

        await renderServer(
            <UserProvider user={createUser(['company.product.category.move'])}>
                <CategoryTreePage />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Переместить' })).toHaveAttribute(
            'href',
            '/company/product/category/move',
        );
    });
});
