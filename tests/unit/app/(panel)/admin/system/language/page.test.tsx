import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import LanguageIndexPage from '@/app/(panel)/admin/system/language/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const languages = {
    data: [{ id: 1, name: 'English', code: 'en', is_active: true, is_main: false, created_at: '2026-12-09 10:00:00' }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Admin language index page', () => {
    it('requests the languages by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(languages);

        await renderServer(
            <LanguageIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.search': 'en', 'filter.is_active': '1' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/system/language', { 'filter.search': 'en', 'filter.is_active': '1' });
        expect(screen.getByLabelText('Название или код')).toHaveValue('en');
        expect(screen.getByLabelText('is_active')).toHaveValue('1');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', '', 'English', 'en', 'Да', 'Нет', '09.12.2026 10:00:00', '']);
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.search=en&filter.is_active=1&page=2'),
        );
    });

    it('shows the row links to the superadmin', async () => {
        vi.mocked(get).mockResolvedValue(languages);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <LanguageIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/system/language/1/show');
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/system/language/1/update');
    });

    it('hides the row links from other users', async () => {
        vi.mocked(get).mockResolvedValue(languages);

        await renderServer(
            <UserProvider user={createUser(['admin.system.language.show', 'admin.system.language.update'])}>
                <LanguageIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });
});
