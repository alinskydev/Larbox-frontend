import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import BrandInputs from '@/app/(panel)/company/product/brand/_components/BrandInputs';
import FormScope from '@/components/form/FormScope';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const brand = {
    name: 'Brand 1',
    image: 'brand.png',
    image_thumbs: {
        original: { raw: 'https://example.com/brand.png' },
        scaleDown_100: { raw: 'https://example.com/100/brand.png' },
        scaleDown_500: { raw: 'https://example.com/500/brand.png' },
    },
    seo_meta_as_array: { ru: [{ name: 'description', content: 'Бренд' }], en: [], uz: [] },
};

describe('BrandInputs', () => {
    it('fills the fields, the image and the meta tags from the brand', () => {
        render(
            <FormScope record={brand}>
                <BrandInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Brand 1');
        expect(document.querySelector('img')).toHaveAttribute('src', 'https://example.com/100/brand.png');
        expect(screen.getByLabelText('seo_meta (RU)')).toHaveValue('<meta name="description" content="Бренд" />');
    });
});
