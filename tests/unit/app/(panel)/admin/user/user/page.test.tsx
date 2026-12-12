import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import UserIndexPage from '@/app/(panel)/admin/user/user/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const users = {
    data: [
        {
            id: 4,
            username: 'employee_1@local.host',
            phone: '998030000001',
            type: 'company_employee',
            profile: { full_name: 'Valiev Ali' },
            company: { name: 'Larbox' },
            created_at: '2026-12-09 10:00:00',
        },
        { id: 5, username: 'deleted@local.host', profile: { full_name: '' }, is_deleted: true },
    ],
    meta: { current_page: 1, last_page: 2, total: 2 },
};

describe('Admin user index page', () => {
    it('requests the users by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(users);

        await renderServer(
            <UserIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.username_or_phone': 'employee' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('admin/user/user', {
            'filter.username_or_phone': 'employee',
            'with[]': ['profile', 'company'],
        });
        expect(screen.getByLabelText('username_or_phone')).toHaveValue('employee');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/admin/user/user');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual([
            '4',
            'employee_1@local.host',
            'Valiev Ali',
            '998030000001',
            'company_employee',
            'Larbox',
            '09.12.2026 10:00:00',
            '',
        ]);
        expect(screen.getByRole('link', { name: '998030000001' })).toHaveAttribute('href', 'tel:+998030000001');
        expect(
            within(screen.getAllByRole('row')[2]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['5', 'deleted@local.host', '', '', '', '', '', '']);
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.username_or_phone=employee&page=2'),
        );
    });

    it('shows the buttons and the row actions to the superadmin', async () => {
        vi.mocked(get).mockResolvedValue(users);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <UserIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/admin/user/user/create');
        expect(screen.getByRole('link', { name: 'Отправить уведомление' })).toHaveAttribute(
            'href',
            '/admin/user/notification/create',
        );
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/admin/user/user/4/show');
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/admin/user/user/4/update');
        expect(screen.getAllByTitle('Удалить')).toHaveLength(1);
        expect(screen.getAllByTitle('Восстановить')).toHaveLength(1);
    });
});
