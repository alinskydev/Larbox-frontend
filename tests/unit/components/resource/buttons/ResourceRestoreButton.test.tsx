import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceRestoreButton from '@/components/resource/buttons/ResourceRestoreButton';
import { createUser } from '@tests/unit/user';

const user = createUser(['admin.company.company.restore']);

describe('ResourceRestoreButton', () => {
    it('is shown for the deleted record with the permission', () => {
        render(
            <UserProvider user={user}>
                <ResourceRestoreButton url="admin/company/company" record={{ id: 1, is_deleted: true }} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Восстановить')).toBeInTheDocument();
    });

    it('is hidden for the record that is not deleted', () => {
        render(
            <UserProvider user={user}>
                <ResourceRestoreButton url="admin/company/company" record={{ id: 1 }} />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Восстановить')).not.toBeInTheDocument();
    });

    it('is hidden without the permission', () => {
        render(<ResourceRestoreButton url="admin/company/company" record={{ id: 1, is_deleted: true }} />);

        expect(screen.queryByTitle('Восстановить')).not.toBeInTheDocument();
    });
    it('is shown only to the superadmin when it is superadmin-only', () => {
        const { unmount } = render(
            <UserProvider user={createUser(['admin.user.user.restore'])}>
                <ResourceRestoreButton url="admin/user/user" record={{ id: 1, is_deleted: true }} isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Восстановить')).not.toBeInTheDocument();

        unmount();
        render(
            <UserProvider user={createUser([], 1)}>
                <ResourceRestoreButton url="admin/user/user" record={{ id: 1, is_deleted: true }} isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.getByTitle('Восстановить')).toBeInTheDocument();
    });
});
