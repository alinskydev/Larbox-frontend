import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RoleInputs from '@/app/(panel)/company/user/role/_components/RoleInputs';
import FormScope from '@/components/form/FormScope';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('RoleInputs', () => {
    it('fills the fields and the routes from the role', () => {
        render(
            <FormScope record={{ name: 'Employee 1', description: 'Sales', routes: ['company.product.product.show'] }}>
                <RoleInputs
                    routes={{
                        company: {
                            product: {
                                product: {
                                    index: 'company.product.product.index',
                                    show: 'company.product.product.show',
                                },
                            },
                        },
                    }}
                />
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Employee 1');
        expect(screen.getByLabelText('description')).toHaveValue('Sales');
        expect(screen.getByRole('checkbox', { name: 'index' })).not.toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'show' })).toBeChecked();
        expect(screen.getByLabelText('is_confirmed')).toBeInTheDocument();
    });
});
