import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import Sidebar from '@/components/layout/Sidebar';
import UserProvider from '@/components/providers/UserProvider';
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
});
