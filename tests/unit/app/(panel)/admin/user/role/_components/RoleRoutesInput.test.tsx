import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import RoleRoutesInput from '@/app/(panel)/admin/user/role/_components/RoleRoutesInput';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';

const routes = {
    admin: { company: { company: { index: 'admin.company.company.index' } } },
    company: { product: { brand: { create: 'company.product.brand.create' } } },
};

describe('RoleRoutesInput', () => {
    it('shows only the routes of the role type', () => {
        render(
            <FormScope record={{ type: 'admin', routes: ['admin.company.company.index'] }}>
                <RoleRoutesInput routes={routes} hasType={false} />
            </FormScope>,
        );

        expect(screen.getByRole('checkbox', { name: 'index' })).toBeChecked();
        expect(screen.queryByRole('checkbox', { name: 'create' })).not.toBeInTheDocument();
        expect(screen.queryByLabelText('type')).not.toBeInTheDocument();
    });

    it('builds the routes of the chosen type and clears the old checks', async () => {
        const user = userEvent.setup();
        render(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{ User: { UserType: { admin: 'Администратор', company_director: 'Директор компании' } } }}
            >
                <RoleRoutesInput routes={routes} hasType />
            </LocaleProvider>,
        );

        expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();

        await user.selectOptions(screen.getByLabelText('type'), 'admin');
        await user.click(screen.getByRole('checkbox', { name: 'index' }));
        await user.selectOptions(screen.getByLabelText('type'), 'company_director');

        expect(screen.queryByRole('checkbox', { name: 'index' })).not.toBeInTheDocument();
        expect(screen.getByRole('checkbox', { name: 'create' })).not.toBeChecked();

        await user.selectOptions(screen.getByLabelText('type'), 'admin');

        expect(screen.getByRole('checkbox', { name: 'index' })).not.toBeChecked();
    });
});
