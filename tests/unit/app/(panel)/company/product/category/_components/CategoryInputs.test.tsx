import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import CategoryInputs from '@/app/(panel)/company/product/category/_components/CategoryInputs';
import FormScope from '@/components/form/FormScope';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('CategoryInputs', () => {
    it('fills the names of every language and the meta tags from the category', () => {
        render(
            <FormScope
                record={{
                    name: { ru: 'Обувь', en: 'Shoes', uz: 'Poyabzal' },
                    seo_meta_as_array: { ru: [], en: [{ name: 'description', content: 'Shoes' }], uz: [] },
                }}
            >
                <CategoryInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('name (RU)')).toHaveValue('Обувь');
        expect(screen.getByLabelText('name (EN)')).toHaveValue('Shoes');
        expect(screen.getByLabelText('seo_meta (EN)')).toHaveValue('<meta name="description" content="Shoes" />');
    });
});
