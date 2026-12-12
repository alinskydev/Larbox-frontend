import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { usePathname } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import Sidebar from '@/components/layout/Sidebar';
import UserProvider from '@/components/providers/UserProvider';
import { logout, setLocale } from '@/lib/utils/actions';
import { createUser } from '@tests/unit/user';

vi.mock('@/lib/config/menu', () => ({
    menu: { 'admin/company/company': 'Компании', 'admin/company/subscription': 'Уровни подписки' },
    superadminMenu: { 'admin/user/user': 'Пользователи' },
}));

describe('Sidebar', () => {
    it('shows only the allowed menu items and marks the current one', () => {
        vi.mocked(usePathname).mockReturnValue('/admin/company/company/1/show');

        render(
            <UserProvider user={createUser(['admin.company.company.index', 'admin.company.subscription.show'])}>
                <Sidebar />
            </UserProvider>,
        );

        expect(screen.getByRole('navigation')).toHaveTextContent(/^Компании$/);
        expect(screen.getByRole('link', { name: 'Компании' })).toHaveAttribute('aria-current', 'page');
    });

    it('adds the superadmin menu to the superadmin', () => {
        render(
            <UserProvider user={createUser(['admin.company.company.index'], 1)}>
                <Sidebar />
            </UserProvider>,
        );

        expect(screen.getByRole('navigation')).toHaveTextContent(/^КомпанииПользователи$/);
        expect(screen.getByRole('link', { name: 'Пользователи' })).toHaveAttribute('href', '/admin/user/user');
    });

    it('links the notifications and the profile of the user', () => {
        render(
            <UserProvider user={createUser([])}>
                <Sidebar />
            </UserProvider>,
        );

        expect(screen.getByTitle('Уведомления')).toHaveAttribute('href', '/common/user/notification');
        expect(screen.getByRole('link', { name: 'admin@local.host' })).toHaveAttribute('href', '/common/user/profile');
    });

    it('logs out only by the logout button, not by the language buttons', async () => {
        const user = userEvent.setup();
        render(
            <UserProvider user={createUser([])}>
                <Sidebar />
            </UserProvider>,
        );

        await user.click(within(screen.getByRole('group', { name: 'Язык' })).getAllByRole('button')[0]!);

        expect(setLocale).toHaveBeenCalledTimes(1);
        expect(logout).not.toHaveBeenCalled();

        await user.click(screen.getByRole('button', { name: 'Выйти' }));

        await waitFor(() => expect(logout).toHaveBeenCalledTimes(1));
    });

    it('returns to the account of the admin under the mask', async () => {
        const user = userEvent.setup();
        render(
            <UserProvider user={createUser([])} isMasked>
                <Sidebar />
            </UserProvider>,
        );

        expect(screen.queryByRole('button', { name: 'Выйти' })).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Вернуться в свою учётную запись' }));

        await waitFor(() => expect(logout).toHaveBeenCalledTimes(1));
    });
});
