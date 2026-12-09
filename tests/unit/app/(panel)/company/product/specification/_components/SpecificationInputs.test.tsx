import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SpecificationInputs from '@/app/(panel)/company/product/specification/_components/SpecificationInputs';
import FormScope from '@/components/form/FormScope';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const specification = {
    name: { ru: 'Размер', en: 'Size', uz: "O'lcham" },
    description: { ru: null, en: 'Size of the product', uz: null },
    options: [{ id: 7, name: { ru: 'Маленький', en: 'Small', uz: 'Kichik' } }],
};

describe('SpecificationInputs', () => {
    it('fills the localized fields and the options with their IDs', () => {
        render(
            <FormScope record={specification}>
                <SpecificationInputs />
            </FormScope>,
        );

        expect(screen.getByLabelText('name (EN)')).toHaveValue('Size');
        expect(screen.getByLabelText('description (EN)')).toHaveValue('Size of the product');
        expect(screen.getByLabelText('options.*.name (RU)')).toHaveValue('Маленький');
        expect(screen.getByLabelText('options.*.name (UZ)')).toHaveAttribute('name', 'options.0.name.uz');
        expect(document.querySelector('input[name="options.0.id"]')).toHaveValue('7');
    });
});
