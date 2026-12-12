import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import { sendRequest } from '@/lib/utils/actions';
import { createUser } from '@tests/unit/user';

const currentUser = createUser(['admin.company.company.delete']);

describe('ResourceDeleteButton', () => {
    it('is shown for the record with the permission', () => {
        render(
            <UserProvider user={currentUser}>
                <ResourceDeleteButton url="admin/company/company" record={{ id: 1 }} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Удалить')).toBeInTheDocument();
    });

    it('asks the confirmation and deletes the record', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <UserProvider user={currentUser}>
                <ResourceDeleteButton url="admin/company/company" record={{ id: 1 }} confirmText="Удалить компанию?" />
            </UserProvider>,
        );

        await user.click(screen.getByTitle('Удалить'));

        expect(window.confirm).toHaveBeenCalledWith('Удалить компанию?');
        expect(sendRequest).toHaveBeenCalledWith(
            'DELETE',
            'admin/company/company/1',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('is hidden for the deleted record', () => {
        render(
            <UserProvider user={currentUser}>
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
