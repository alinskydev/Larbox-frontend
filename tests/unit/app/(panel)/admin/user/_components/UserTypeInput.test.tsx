import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserTypeInput from '@/app/(panel)/admin/user/_components/UserTypeInput';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';

const enums = {
    User: {
        UserType: {
            admin: 'Администратор',
            company_director: 'Директор компании',
            company_employee: 'Сотрудник компании',
        },
    },
};

describe('UserTypeInput', () => {
    it('shows all user types from the enums', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <FormScope record={{ type: 'company_employee' }}>
                    <UserTypeInput name="type" emptyText="Все" />
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
            'Все',
            'Администратор',
            'Директор компании',
            'Сотрудник компании',
        ]);
        expect(screen.getByLabelText('type')).toHaveValue('company_employee');
    });

    it('shows only the given types', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <UserTypeInput name="type" types={['admin', 'company_director']} />
            </LocaleProvider>,
        );

        expect(screen.getAllByRole('option').map(({ textContent }) => textContent)).toEqual([
            'Не выбрано',
            'Администратор',
            'Директор компании',
        ]);
    });
});
