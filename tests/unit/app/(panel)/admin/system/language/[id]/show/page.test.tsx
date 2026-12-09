import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import LanguageShowPage from '@/app/(panel)/admin/system/language/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const language = { id: 1, name: 'English', code: 'en', is_active: true, is_main: false };

describe('Admin language show page', () => {
    it('shows the language', async () => {
        vi.mocked(get).mockResolvedValue(language);

        await renderServer(
            <LanguageShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('admin/system/language/1');
        expect(screen.getByRole('heading', { name: 'English' })).toBeInTheDocument();
        expect(screen.getByText('en')).toBeInTheDocument();
        expect(screen.getByText('Да')).toBeInTheDocument();
        expect(screen.getByText('Нет')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button to the superadmin', async () => {
        vi.mocked(get).mockResolvedValue(language);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <LanguageShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/admin/system/language/1/update',
        );
    });
});
