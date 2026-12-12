import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ProductShowPage from '@/app/(panel)/company/product/product/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { downloadFile } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const product = {
    id: 2,
    parent_id: 1,
    name: 'Product 1-1',
    full_name: 'Product 1-1 | Red',
    parent: { full_name: 'Product 1' },
    category: { full_localized_name: 'Shoes | Boots' },
    brand: { name: 'Brand 1' },
    barcode: '0000000000011',
    price: { price: 1500 },
    options: [{ name: { ru: 'Красный', en: 'Red' } }, { name: { ru: 'Большой' } }],
    description: { en: '<p>Description</p>', ru: '<p>Описание</p>' },
    image_list_thumbs: [
        {
            original: { raw: 'https://example.com/a.png' },
            scaleDown_100: { raw: 'https://example.com/100/a.png' },
            scaleDown_500: { raw: 'https://example.com/500/a.png' },
        },
    ],
    created_at: '2026-12-09 10:00:00',
};

describe('Company product show page', () => {
    it('requests the product with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue(product);

        await renderServer(
            <ProductShowPage params={Promise.resolve({ id: '2' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/product/product/2', {
            'with[]': ['parent', 'category.ancestors', 'brand', 'options', 'price'],
        });
        expect(screen.getByRole('heading', { name: 'Product 1-1 | Red' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Product 1' })).toHaveAttribute(
            'href',
            '/company/product/product/1/show',
        );
        expect(screen.getByText('Shoes | Boots')).toBeInTheDocument();
        expect(screen.getByText('1,500.00')).toBeInTheDocument();
        expect(screen.getByText('Red')).toBeInTheDocument();
        expect(screen.queryByText('Большой')).not.toBeInTheDocument();
        expect(document.querySelector('img')).toHaveAttribute('src', 'https://example.com/100/a.png');
        expect(document.querySelector('iframe')).toHaveAttribute(
            'srcdoc',
            expect.stringContaining('<p>Description</p>'),
        );
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('requests the product as PDF', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(product);
        vi.mocked(downloadFile).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        await renderServer(
            <ProductShowPage params={Promise.resolve({ id: '2' })} searchParams={Promise.resolve({})} />,
        );

        await user.click(screen.getByRole('button', { name: 'Скачать PDF' }));

        await waitFor(() => expect(downloadFile).toHaveBeenCalledWith('company/product/product/2', { format: 'pdf' }));
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(product);

        await renderServer(
            <UserProvider user={createUser(['company.product.product.update'])}>
                <ProductShowPage params={Promise.resolve({ id: '2' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/product/product/2/update',
        );
    });
});
