import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import CompanyShowPage from '@/app/(panel)/admin/company/company/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const company = {
    id: 1,
    name: 'Larbox',
    address: 'Tashkent',
    subscription: { name: 'Premium' },
    parent: { name: 'Holding' },
    created_at: '2026-12-09 10:00:00',
    director: { username: 'director@local.host', phone: '998901234567', roles: [{ name: 'Director' }] },
    credential: { telegram_chats: [{ name: 'Main', chat_id: 123 }] },
};

describe('Admin company show page', () => {
    it('requests the company with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue(company);

        await renderServer(
            <CompanyShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('admin/company/company/1', {
            'with[]': ['parent', 'subscription', 'credential', 'director.roles'],
        });
        expect(screen.getByRole('heading', { name: 'Larbox' })).toBeInTheDocument();
        expect(screen.getByText('Premium')).toBeInTheDocument();
        expect(screen.getByText('Holding')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'director@local.host' })).toHaveAttribute(
            'href',
            'mailto:director@local.host',
        );
        expect(screen.getByRole('link', { name: '998901234567' })).toHaveAttribute('href', 'tel:+998901234567');
        expect(screen.getByText('Director')).toBeInTheDocument();
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Main', '123']);
    });

    it('shows the permitted actions without the superadmin one to the user with all permissions', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(company);

        await renderServer(
            <UserProvider
                user={createUser(['admin.company.company.update', 'admin.company.company.reset-daily-limit'])}
            >
                <CompanyShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.queryByRole('link', { name: 'Доступы к интеграциям' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/admin/company/company/1/update',
        );

        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await user.click(screen.getByRole('button', { name: 'Сбросить дневной лимит' }));

        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/company/company/1/reset-daily-limit',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('shows only the superadmin action to the superadmin without permissions', async () => {
        vi.mocked(get).mockResolvedValue(company);

        await renderServer(
            <UserProvider user={createUser([], 1)}>
                <CompanyShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Доступы к интеграциям' })).toHaveAttribute(
            'href',
            '/admin/company/company/1/update-credential',
        );
        expect(screen.queryByRole('button', { name: 'Сбросить дневной лимит' })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });
});
