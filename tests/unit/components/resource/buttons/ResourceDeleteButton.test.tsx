import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import { createUser } from '@tests/unit/user';

const user = createUser(['admin.company.company.delete']);

describe('ResourceDeleteButton', () => {
    it('is shown for the record with the permission', () => {
        render(
            <UserProvider user={user}>
                <ResourceDeleteButton url="admin/company/company" record={{ id: 1 }} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Удалить')).toBeInTheDocument();
    });

    it('is hidden for the deleted record', () => {
        render(
            <UserProvider user={user}>
                <ResourceDeleteButton url="admin/company/company" record={{ id: 1, is_deleted: true }} />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });

    it('is hidden without the permission', () => {
        render(<ResourceDeleteButton url="admin/company/company" record={{ id: 1 }} />);

        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
    it('is shown only to the superadmin when it is superadmin-only', () => {
        const { unmount } = render(
            <UserProvider user={createUser(['admin.user.user.delete'])}>
                <ResourceDeleteButton url="admin/user/user" record={{ id: 1 }} isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();

        unmount();
        render(
            <UserProvider user={createUser([], 1)}>
                <ResourceDeleteButton url="admin/user/user" record={{ id: 1 }} isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.getByTitle('Удалить')).toBeInTheDocument();
    });
});
