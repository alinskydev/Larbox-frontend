import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RecordActionTypeInput from '@/app/(panel)/company/audit/record-action/_components/RecordActionTypeInput';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';

const enums = { Audit: { RecordActionType: { create: 'Создание', update: 'Редактирование' } } };

describe('RecordActionTypeInput', () => {
    it('renders the types from the enums', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <FormScope record={{ 'filter.type': 'update' }}>
                    <RecordActionTypeInput name="filter.type" />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getByRole('option', { name: 'Создание' })).toHaveValue('create');
        expect(screen.getByLabelText('type')).toHaveValue('update');
    });

    it('renders only the empty option without the enums', () => {
        render(<RecordActionTypeInput name="filter.type" />);

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual(['Все']);
    });
});
