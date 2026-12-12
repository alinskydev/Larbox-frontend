import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import ProductInputs from '@/app/(panel)/company/product/product/_components/ProductInputs';
import FormScope from '@/components/form/FormScope';
import { searchRecords } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const product = {
    parent_id: 1,
    parent: { id: 1, full_name: 'Product 1' },
    name: 'Product 1-1',
    category_id: 4,
    category: { id: 4, full_localized_name: 'Shoes | Boots' },
    brand_id: 2,
    brand: { id: 2, name: 'Brand 1' },
    barcode: '0000000000011',
    description: { en: '<p>Description</p>', ru: null },
    image_list: ['a.png'],
    image_list_thumbs: [
        {
            original: { raw: 'https://example.com/a.png' },
            scaleDown_100: { raw: 'https://example.com/100/a.png' },
            scaleDown_500: { raw: 'https://example.com/500/a.png' },
        },
    ],
    options: [{ id: 7, name: { ru: 'Красный', uz: 'Qizil' } }],
};

describe('ProductInputs', () => {
    it('fills the fields from the product and its relations without requests', () => {
        render(
            <FormScope record={product}>
                <ProductInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('parent_id')).toHaveAttribute('placeholder', 'Product 1');
        expect(screen.getByLabelText('parent_id')).toBeEnabled();
        expect(screen.getByLabelText('name')).toHaveValue('Product 1-1');
        expect(screen.getByLabelText('category_id')).toHaveAttribute('placeholder', 'Shoes | Boots');
        expect(screen.getByLabelText('brand_id')).toHaveAttribute('placeholder', 'Brand 1');
        expect(screen.getByLabelText('barcode')).toHaveValue('0000000000011');
        expect(screen.getByLabelText('description (EN)')).toHaveValue('<p>Description</p>');
        expect(screen.getByLabelText('description (RU)')).toHaveValue('');
        expect(document.querySelector('img')).toHaveAttribute('src', 'https://example.com/100/a.png');
        expect(screen.getByRole('button', { name: 'Красный ×' })).toBeInTheDocument();
        expect(screen.getByLabelText('seo_meta (RU)')).toHaveValue('');
        expect(searchRecords).not.toHaveBeenCalled();
    });

    it('disables the parent product when asked', () => {
        render(
            <FormScope record={product}>
                <ProductInputs isParentDisabled />
            </FormScope>,
        );

        expect(screen.getByLabelText('parent_id')).toBeDisabled();
        expect(document.querySelector('input[type="hidden"][name="parent_id"]')).toBeDisabled();
    });
});
