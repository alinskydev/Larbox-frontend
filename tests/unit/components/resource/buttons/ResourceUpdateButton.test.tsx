import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import { createUser } from '@tests/unit/user';

const user = createUser(['admin.company.company.update']);

describe('ResourceUpdateButton', () => {
    it('links to the update page with the permission', async () => {
        render(
            <UserProvider user={user}>
                {await ResourceUpdateButton({ url: 'admin/company/company', record: { id: 1 } })}
            </UserProvider>,
        );

        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/company/company/1/update');
    });

    it('is hidden for the deleted record', async () => {
        render(
            <UserProvider user={user}>
                {await ResourceUpdateButton({ url: 'admin/company/company', record: { id: 1, is_deleted: true } })}
            </UserProvider>,
        );

        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });

    it('is hidden without the permission', async () => {
        render(await ResourceUpdateButton({ url: 'admin/company/company', record: { id: 1 } }));

        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });
    it('is shown only to the superadmin when it is superadmin-only', async () => {
        const button = await ResourceUpdateButton({
            url: 'admin/user/user',
            record: { id: 1 },
            isSuperadminOnly: true,
        });

        const { unmount } = render(<UserProvider user={createUser(['admin.user.user.update'])}>{button}</UserProvider>);

        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();

        unmount();
        render(<UserProvider user={createUser([], 1)}>{button}</UserProvider>);

        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/user/user/1/update');
    });
});
