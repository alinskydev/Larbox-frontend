import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import LocaleProvider from '@/components/providers/LocaleProvider';

const enums = {
    Trade: { PurchaseStatus: { pending: 'Ожидает', completed: 'Завершено', cancelled: 'Отменено' } },
};

describe('EnumSelectInput', () => {
    it('renders the options of the enum and selects the value of the record', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <FormScope record={{ status: 'completed' }}>
                    <EnumSelectInput name="status" module="Trade" enumName="PurchaseStatus" emptyText="Все" />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getByLabelText('status')).toHaveValue('completed');
        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
            'Все',
            'Ожидает',
            'Завершено',
            'Отменено',
        ]);
    });

    it('renders only the given values', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <EnumSelectInput
                    name="status"
                    module="Trade"
                    enumName="PurchaseStatus"
                    values={['pending', 'cancelled']}
                />
            </LocaleProvider>,
        );

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
            'Не выбрано',
            'Ожидает',
            'Отменено',
        ]);
    });

    it('renders only the empty option without the enum', () => {
        render(<EnumSelectInput name="status" module="Trade" enumName="PurchaseStatus" />);

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual(['Не выбрано']);
    });
});
