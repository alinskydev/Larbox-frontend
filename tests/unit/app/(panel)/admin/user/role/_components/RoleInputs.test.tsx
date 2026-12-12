import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import RoleInputs from '@/app/(panel)/admin/user/role/_components/RoleInputs';
import FormScope from '@/components/form/FormScope';
import LocaleProvider from '@/components/providers/LocaleProvider';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const routes = { admin: { company: { company: { index: 'admin.company.company.index' } } } };

describe('RoleInputs', () => {
    it('fills the fields and the routes from the role', () => {
        render(
            <FormScope
                record={{
                    name: 'Admin 1',
                    type: 'admin',
                    description: 'Main',
                    routes: ['admin.company.company.index'],
                }}
            >
                <RoleInputs routes={routes} />
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toHaveValue('Admin 1');
        expect(screen.getByLabelText('description')).toHaveValue('Main');
        expect(screen.getByRole('checkbox', { name: 'index' })).toBeChecked();
        expect(screen.getByLabelText('is_confirmed')).not.toBeChecked();
        expect(screen.queryByLabelText('type')).not.toBeInTheDocument();
    });

    it('offers the admin and director types when asked', () => {
        render(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{
                    'User': {
                        'UserType': {
                            'admin': 'Администратор',
                            'company_director': 'Директор компании',
                            'company_employee': 'Сотрудник компании',
                        },
                    },
                }}
            >
                <RoleInputs routes={routes} hasType />
            </LocaleProvider>,
        );

        expect(screen.getByRole('option', { name: 'Администратор' })).toBeInTheDocument();
        expect(screen.getByRole('option', { name: 'Директор компании' })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: 'Сотрудник компании' })).not.toBeInTheDocument();
    });
});
