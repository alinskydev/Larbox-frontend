import { render, screen } from '@testing-library/react';
import { redirect } from 'next/navigation';
import { describe, expect, it } from 'vitest';
import Can from '@/components/access/Can';
import UserProvider from '@/components/providers/UserProvider';
import { createUser } from '@tests/unit/user';

const user = createUser(['company.company.company.index']);

describe('Can', () => {
    it('shows the children with the permission', () => {
        render(
            <UserProvider user={user}>
                <Can permission="company/company/company/index">Allowed</Can>
            </UserProvider>,
        );

        expect(screen.getByText('Allowed')).toBeInTheDocument();
    });

    it('hides the children without the permission', () => {
        render(
            <UserProvider user={user}>
                <Can permission="admin/company/company/index">Allowed</Can>
            </UserProvider>,
        );

        expect(screen.queryByText('Allowed')).not.toBeInTheDocument();
        expect(redirect).not.toHaveBeenCalled();
    });

    it('redirects without the permission when the redirect URL is given', () => {
        expect(() =>
            render(
                <UserProvider user={user}>
                    <Can permission="admin/company/company/index" redirectUrl="/common/forbidden">
                        Allowed
                    </Can>
                </UserProvider>,
            ),
        ).toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
