import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ProductIndexPage from '@/app/(panel)/company/product/product/page';
import UserProvider from '@/components/providers/UserProvider';
import { downloadFile } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const products = {
    data: [
        {
            id: 1,
            full_name: 'Product 1 | Red',
            barcode: '0000000000001',
            image_list_thumbs: [],
            category: { full_localized_name: 'Shoes | Boots' },
            brand: { name: 'Brand 1' },
            price: { price: 1500 },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company product index page', () => {
    it('requests the products with the relations by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <ProductIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.search': 'Prod', 'filter.price.price.0': '100' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/product/product', {
            'filter.search': 'Prod',
            'filter.price.price.0': '100',
            'with[]': ['category.ancestors', 'brand', 'price'],
        });
        expect(screen.getByLabelText('Название или штрихкод')).toHaveValue('Prod');
        expect(screen.getByLabelText('Цена от')).toHaveValue(100);
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual([
            '1',
            '',
            'Product 1 | Red',
            'Shoes | Boots',
            'Brand 1',
            '0000000000001',
            '1,500.00',
            '09.12.2026 10:00:00',
            '',
        ]);
        expect(screen.queryByRole('link', { name: 'Импорт из Excel' })).not.toBeInTheDocument();
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.search=Prod&filter.price.price.0=100&page=2'),
        );
    });

    it('exports the found products to Excel', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(products);
        vi.mocked(downloadFile).mockResolvedValue({ ok: true, status: 202, data: { message: 'Позже' } });

        await renderServer(
            <ProductIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.search': 'Prod' })}
            />,
        );

        await user.click(screen.getByRole('button', { name: 'Экспорт в Excel' }));

        await waitFor(() =>
            expect(downloadFile).toHaveBeenCalledWith('company/product/product', {
                'filter.search': 'Prod',
                format: 'excel',
            }),
        );
    });

    it('shows the import and create buttons, the row actions and the deleted filter by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(products);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.product.product.excel-import.process',
                    'company.product.product.create',
                    'company.product.product.show',
                    'company.product.product.restore',
                ])}
            >
                <ProductIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Импорт из Excel' })).toHaveAttribute(
            'href',
            '/company/product/product/excel-import',
        );
        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/company/product/product/create',
        );
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/product/product/1/show');
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });
});
