import { screen } from '@testing-library/react';
import { cookies } from 'next/headers';
import { describe, expect, it, vi } from 'vitest';
import PanelLayout from '@/app/(panel)/layout';
import { adminTokenCookie } from '@/lib/config/app';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

describe('Panel layout', () => {
    it('shows the page with the menu of the current user', async () => {
        vi.mocked(get).mockResolvedValue(createUser(['admin.company.company.index']));

        await renderServer(
            <PanelLayout>
                <p>Page</p>
            </PanelLayout>,
        );

        expect(get).toHaveBeenCalledWith('common/user/profile');
        expect(screen.getByText('admin@local.host')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Компании' })).toHaveAttribute('href', '/admin/company/company');
        expect(screen.getByText('Page')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Выйти' })).toBeInTheDocument();
    });

    it('offers to return to the admin under the mask', async () => {
        vi.mocked(get).mockResolvedValue(createUser([]));
        (await cookies()).set(adminTokenCookie.name, 'Bearer 1|admin');

        await renderServer(
            <PanelLayout>
                <p>Page</p>
            </PanelLayout>,
        );

        expect(screen.getByRole('button', { name: 'Вернуться в свою учётную запись' })).toBeInTheDocument();
    });
});
