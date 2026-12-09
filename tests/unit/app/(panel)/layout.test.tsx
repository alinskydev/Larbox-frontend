import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import PanelLayout from '@/app/(panel)/layout';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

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
    });
});
