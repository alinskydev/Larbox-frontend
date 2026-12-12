import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import { createUser } from '@tests/unit/user';

const user = createUser(['admin.company.company.show']);

describe('ResourceShowButton', () => {
    it('links to the record page with the permission', async () => {
        render(
            <UserProvider user={user}>
                {await ResourceShowButton({ url: 'admin/company/company', record: { id: 1 } })}
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/company/company/1/show');
    });

    it('is hidden for the deleted record', async () => {
        render(
            <UserProvider user={user}>
                {await ResourceShowButton({ url: 'admin/company/company', record: { id: 1, is_deleted: true } })}
            </UserProvider>,
        );

        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
    });

    it('is hidden without the permission', async () => {
        render(await ResourceShowButton({ url: 'admin/company/company', record: { id: 1 } }));

        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
    });

    it('is shown without the permission when it is public', async () => {
        render(await ResourceShowButton({ url: 'common/user/notification', record: { id: 1 }, isPublic: true }));

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/common/user/notification/1/show');
    });

    it('adds the params to the link', async () => {
        render(
            <UserProvider user={user}>
                {await ResourceShowButton({
                    url: 'admin/company/company',
                    record: { id: 1 },
                    params: { 'filter.created_at.0': '2026-12-09 10:00:00' },
                })}
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute(
            'href',
            '/admin/company/company/1/show?filter.created_at.0=2026-12-09+10%3A00%3A00',
        );
    });

    it('is shown only to the superadmin when it is superadmin-only', async () => {
        const button = await ResourceShowButton({ url: 'admin/user/user', record: { id: 1 }, isSuperadminOnly: true });

        const { unmount } = render(<UserProvider user={createUser(['admin.user.user.show'])}>{button}</UserProvider>);

        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();

        unmount();
        render(<UserProvider user={createUser([], 1)}>{button}</UserProvider>);

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/user/user/1/show');
    });
});
