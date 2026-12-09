import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserProvider from '@/components/providers/UserProvider';
import ResourceDeletedFilter from '@/components/resource/filters/ResourceDeletedFilter';
import { createUser } from '@/tests/unit/user';

describe('ResourceDeletedFilter', () => {
    it('is shown with the restore permission', () => {
        render(
            <UserProvider user={createUser(['admin.company.company.restore'])}>
                <ResourceDeletedFilter url="admin/company/company" />
            </UserProvider>,
        );

        expect(screen.getByLabelText('Удалённые записи')).toHaveAttribute('name', 'show.0');
    });

    it('is hidden without the restore permission', () => {
        render(<ResourceDeletedFilter url="admin/company/company" />);

        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
    });
});
