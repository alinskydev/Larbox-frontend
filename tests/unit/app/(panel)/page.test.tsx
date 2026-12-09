import { render } from '@testing-library/react';
import { useRouter } from 'next/navigation';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/(panel)/page';
import UserProvider from '@/components/providers/UserProvider';
import { createUser } from '@/tests/unit/user';

describe('Home page', () => {
    it('redirects to the first allowed menu item', () => {
        render(
            <UserProvider user={createUser(['company.company.company.index', 'admin.company.subscription.index'])}>
                <HomePage />
            </UserProvider>,
        );

        expect(useRouter().replace).toHaveBeenCalledWith('/admin/company/subscription');
    });

    it('redirects to the forbidden page without the allowed menu items', () => {
        render(
            <UserProvider user={createUser([])}>
                <HomePage />
            </UserProvider>,
        );

        expect(useRouter().replace).toHaveBeenCalledWith('/common/forbidden');
    });
});
