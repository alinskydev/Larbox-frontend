import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import SelectInput from '@/components/inputs/SelectInput';
import LocaleProvider from '@/components/providers/LocaleProvider';

describe('SelectInput', () => {
    it('translates the options and selects the record value', () => {
        render(
            <LocaleProvider
                locale="en"
                translations={{ 'Да': 'Yes', 'Нет': 'No', 'Не выбрано': 'Not chosen' }}
                enums={{}}
            >
                <FormScope record={{ is_root: 0 }}>
                    <SelectInput name="is_root" options={{ 1: 'Да', 0: 'Нет' }} />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
            'Not chosen',
            'No',
            'Yes',
        ]);
        expect(screen.getByLabelText('is_root')).toHaveValue('0');
    });

    it('selects the empty option without the record value', () => {
        render(<SelectInput name="is_root" options={{ 1: 'Да', 0: 'Нет' }} emptyText="Все" />);

        expect(screen.getByLabelText('is_root')).toHaveValue('');
        expect(screen.getByRole('option', { name: 'Все' })).toBeInTheDocument();
    });
});
