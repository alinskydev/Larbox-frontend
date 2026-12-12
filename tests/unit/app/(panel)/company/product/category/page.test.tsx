import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CategoryIndexPage from '@/app/(panel)/company/product/category/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const categories = {
    data: [{ id: 3, full_localized_name: 'Shoes | Boots', created_at: '2026-12-09 10:00:00' }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company category index page', () => {
    it('requests the categories by the filters and shows them with their path', async () => {
        vi.mocked(get).mockResolvedValue(categories);

        await renderServer(
            <CategoryIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Boo' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/product/category', { 'filter.name': 'Boo' });
        expect(screen.getByLabelText('name')).toHaveValue('Boo');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['3', 'Shoes | Boots', '09.12.2026 10:00:00', '']);
        expect(screen.queryByRole('link', { name: 'Дерево категорий' })).not.toBeInTheDocument();
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Boo&page=2'),
        );
    });

    it('shows the tree and create buttons, the row actions and the deleted filter by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(categories);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.product.category.tree',
                    'company.product.category.create',
                    'company.product.category.show',
                    'company.product.category.restore',
                ])}
            >
                <CategoryIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Дерево категорий' })).toHaveAttribute(
            'href',
            '/company/product/category/tree',
        );
        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/company/product/category/create',
        );
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/product/category/3/show');
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });
});
