import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CompanyShowPage from '@/app/(panel)/company/company/company/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const company = {
    id: 1,
    name: 'Larbox',
    address: 'Tashkent',
    director: { username: 'director@local.host', phone: null },
    credential: { telegram_chats: [{ name: 'Main', chat_id: 123 }] },
};

describe('Company show page', () => {
    it('requests the company with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue(company);

        await renderServer(
            <CompanyShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/company/company/1', {
            'with[]': ['parent', 'subscription', 'credential', 'director.profile'],
        });
        expect(screen.getByRole('heading', { name: 'Larbox' })).toBeInTheDocument();
        expect(screen.getByText('Tashkent')).toBeInTheDocument();
        expect(screen.getAllByRole('link').map(({ textContent }) => textContent)).toEqual([
            '← Назад',
            'director@local.host',
        ]);
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Main', '123']);
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(company);

        await renderServer(
            <UserProvider user={createUser(['company.company.company.update'])}>
                <CompanyShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/company/company/1/update',
        );
    });
});
