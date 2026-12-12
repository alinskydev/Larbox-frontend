import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const user = createUser(['admin.company.company.update']);

describe('ResourceUpdateButton', () => {
    it('links to the update page with the permission', async () => {
        await renderServer(
            <UserProvider user={user}>
                <ResourceUpdateButton url="admin/company/company" record={{ id: 1 }} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/company/company/1/update');
    });

    it('is hidden for the deleted record', async () => {
        await renderServer(
            <UserProvider user={user}>
                <ResourceUpdateButton url="admin/company/company" record={{ id: 1, is_deleted: true }} />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });

    it('is hidden without the permission', async () => {
        render(await ResourceUpdateButton({ url: 'admin/company/company', record: { id: 1 } }));

        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });

    it('is shown only to the superadmin when it is superadmin-only', async () => {
        const { unmount } = await renderServer(
            <UserProvider user={createUser(['admin.user.user.update'])}>
                <ResourceUpdateButton url="admin/user/user" record={{ id: 1 }} isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();

        unmount();
        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <ResourceUpdateButton url="admin/user/user" record={{ id: 1 }} isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/user/user/1/update');
    });
});
