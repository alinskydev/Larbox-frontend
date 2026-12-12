import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceDeletedFilter from '@/components/resource/filters/ResourceDeletedFilter';
import { createUser } from '@tests/unit/user';

describe('ResourceDeletedFilter', () => {
    it('is shown with the restore permission', () => {
        render(
            <UserProvider user={createUser(['admin.company.company.restore'])}>
                <ResourceDeletedFilter url="admin/company/company" />
            </UserProvider>,
        );

        expect(screen.getByLabelText('Удалённые записи')).toHaveAttribute('name', 'show.0');
        expect(screen.getByRole('option', { name: 'Без удалённых' })).toHaveValue('');
        expect(screen.getByRole('option', { name: 'Вместе с удалёнными' })).toHaveValue('with_deleted');
        expect(screen.getByRole('option', { name: 'Только удалённые' })).toHaveValue('only_deleted');
    });

    it('is hidden without the restore permission', () => {
        render(<ResourceDeletedFilter url="admin/company/company" />);

        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
    });

    it('is shown only to the superadmin when it is superadmin-only', () => {
        const { unmount } = render(
            <UserProvider user={createUser(['admin.user.user.restore'])}>
                <ResourceDeletedFilter url="admin/user/user" isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();

        unmount();
        render(
            <UserProvider user={createUser([], 1)}>
                <ResourceDeletedFilter url="admin/user/user" isSuperadminOnly />
            </UserProvider>,
        );

        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
    });
});
