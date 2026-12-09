import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import OptionsInput from '@/app/(panel)/company/product/product/_components/OptionsInput';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';
import { searchRecords } from '@/lib/utils/actions';

describe('OptionsInput', () => {
    it('shows the chosen options by their names in the current language', () => {
        render(
            <LocaleProvider locale="en" translations={{}} enums={{}}>
                <FormScope record={{ options: [{ id: 7, name: { ru: 'Красный', en: 'Red' } }] }}>
                    <OptionsInput />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getByRole('button', { name: 'Red ×' })).toBeInTheDocument();
        expect(document.querySelector('input[name="options[]"]')).toHaveValue('7');
        expect(searchRecords).not.toHaveBeenCalled();
    });
});
