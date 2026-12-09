import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import UserProvider, { useUser } from '@/components/providers/UserProvider';
import { createUser } from '@/tests/unit/user';

function Access({ permission }: { permission: string }): ReactNode {
    const { can } = useUser();

    return <p>{`${permission}: ${can(permission)}`}</p>;
}

describe('UserProvider', () => {
    it('checks the permission by the route name of the URL', () => {
        render(
            <UserProvider user={createUser(['admin.company.company.index'])}>
                <Access permission="admin/company/company/index" />
                <Access permission="admin/company/company/create" />
            </UserProvider>,
        );

        expect(screen.getByText('admin/company/company/index: true')).toBeInTheDocument();
        expect(screen.getByText('admin/company/company/create: false')).toBeInTheDocument();
    });
});
