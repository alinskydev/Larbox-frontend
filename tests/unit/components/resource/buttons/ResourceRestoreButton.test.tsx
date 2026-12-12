import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceRestoreButton from '@/components/resource/buttons/ResourceRestoreButton';
import { sendRequest } from '@/lib/utils/actions';
import { createUser } from '@tests/unit/user';

const currentUser = createUser(['admin.company.company.restore']);

describe('ResourceRestoreButton', () => {
    it('is shown for the deleted record with the permission', () => {
        render(
            <UserProvider user={currentUser}>
                <ResourceRestoreButton url="admin/company/company" record={{ id: 1, is_deleted: true }} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Восстановить')).toBeInTheDocument();
    });

    it('restores the record without the confirmation', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm');
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <UserProvider user={currentUser}>
                <ResourceRestoreButton url="admin/company/company" record={{ id: 1, is_deleted: true }} />
            </UserProvider>,
        );

        await user.click(screen.getByTitle('Восстановить'));

        expect(window.confirm).not.toHaveBeenCalled();
        expect(sendRequest).toHaveBeenCalledWith(
            'DELETE',
            'admin/company/company/1/restore',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('is hidden for the record that is not deleted', () => {
        render(
            <UserProvider user={currentUser}>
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
