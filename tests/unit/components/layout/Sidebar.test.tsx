import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import Sidebar from '@/components/layout/Sidebar';
import UserProvider from '@/components/providers/UserProvider';
import { createUser } from '@/tests/unit/user';

describe('Sidebar', () => {
    it('shows only the allowed menu items and marks the current one', () => {
        vi.mocked(usePathname).mockReturnValue('/admin/company/company/1/show');

        render(
            <UserProvider user={createUser(['admin.company.company.index', 'admin.company.subscription.show'])}>
                <Sidebar />
            </UserProvider>,
        );

        expect(screen.getAllByRole('link').map(({ textContent }) => textContent)).toEqual(['Компании']);
        expect(screen.getByRole('link', { name: 'Компании' })).toHaveAttribute('aria-current', 'page');
        expect(screen.getByText('admin@local.host')).toBeInTheDocument();
    });
});
