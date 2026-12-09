import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import UserProvider from '@/components/providers/UserProvider';
import { createUser } from '@/tests/unit/user';

describe('SuperadminOnly', () => {
    it('shows the children to the user with ID 1', () => {
        render(
            <UserProvider user={createUser([], 1)}>
                <SuperadminOnly>Secret</SuperadminOnly>
            </UserProvider>,
        );

        expect(screen.getByText('Secret')).toBeInTheDocument();
    });

    it('hides the children from other users', () => {
        render(
            <UserProvider user={createUser([])}>
                <SuperadminOnly>Secret</SuperadminOnly>
            </UserProvider>,
        );

        expect(screen.queryByText('Secret')).not.toBeInTheDocument();
    });
});
