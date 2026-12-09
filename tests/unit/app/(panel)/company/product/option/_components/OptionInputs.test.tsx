import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import OptionInputs from '@/app/(panel)/company/product/option/_components/OptionInputs';
import FormScope from '@/components/form/FormScope';
import { searchRecords } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('OptionInputs', () => {
    it('loads the specification by its ID and fills the names', async () => {
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 1, name: 'Size' }] });

        render(
            <FormScope record={{ specification_id: 1, name: { ru: 'Маленький', en: 'Small', uz: 'Kichik' } }}>
                <OptionInputs />
            </FormScope>,
        );

        expect(await screen.findByPlaceholderText('Size')).toBe(screen.getByLabelText('specification_id'));
        expect(searchRecords).toHaveBeenCalledWith(
            'common/record/product_specification',
            'value',
            { 'filter.id': ['1'] },
            undefined,
            undefined,
        );
        expect(screen.getByLabelText('name (EN)')).toHaveValue('Small');
    });
});
