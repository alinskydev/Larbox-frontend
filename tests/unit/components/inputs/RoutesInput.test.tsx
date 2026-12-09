import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RoutesInput from '@/components/inputs/RoutesInput';
import FormScope from '@/components/form/FormScope';

const routes = {
    company: {
        company: {
            company: { index: 'company.company.company.index', update: 'company.company.company.update' },
        },
        product: {
            product: {
                'excel-import': { example: 'company.product.product.excel-import.example' },
                'index': 'company.product.product.index',
            },
        },
    },
};

describe('RoutesInput', () => {
    it('groups the routes by their sections and checks the routes of the role', () => {
        render(
            <FormScope record={{ routes: ['company.company.company.index'] }}>
                <RoutesInput name="routes" routes={routes} />
            </FormScope>,
        );

        const groups = screen.getAllByRole('group');
        const companyGroup = screen.getByRole('group', { name: 'company.company.company' });

        expect(groups.map((group) => group.firstChild?.textContent)).toEqual([
            'company.company.company',
            'company.product.product.excel-import',
            'company.product.product',
        ]);
        expect(within(companyGroup).getByRole('checkbox', { name: 'index' })).toBeChecked();
        expect(within(companyGroup).getByRole('checkbox', { name: 'update' })).not.toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'example' })).toHaveAttribute(
            'value',
            'company.product.product.excel-import.example',
        );
    });

    it('sends the empty list when no route is checked', () => {
        const { container } = render(
            <form>
                <RoutesInput name="routes" routes={routes} />
            </form>,
        );

        const data = new FormData(container.querySelector('form') ?? undefined);

        expect(data.getAll('routes')).toEqual(['']);
        expect(data.getAll('routes[]')).toEqual([]);
    });
});
