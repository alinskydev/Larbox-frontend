import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import PurchaseIndexPage from '@/app/(panel)/company/trade/purchase/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const enums = { Trade: { PurchaseStatus: { pending: 'Ожидает', completed: 'Завершено' } } };

const purchases = {
    data: [
        {
            id: 1,
            status: 'pending',
            stock: { name: 'Main' },
            creator: { username: 'director@local.host' },
            created_at: '2026-12-09 10:00:00',
        },
        { id: 2, status: 'completed', stock: { name: 'Main' }, created_at: '2026-12-09 11:00:00' },
    ],
    meta: { current_page: 1, last_page: 2, total: 2 },
};

describe('Company purchase index page', () => {
    it('requests the purchases by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(purchases);

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <PurchaseIndexPage
                    params={Promise.resolve({ id: '' })}
                    searchParams={Promise.resolve({ 'filter.status': 'pending', 'filter.created_at.0': '2026-12-01' })}
                />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/purchase', {
            'filter.status': 'pending',
            'filter.created_at.0': '2026-12-01',
            'with[]': ['stock', 'creator.profile'],
        });
        expect(screen.getByLabelText('status')).toHaveValue('pending');
        expect(screen.getByLabelText('Дата создания с')).toHaveValue('01.12.2026');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/company/trade/purchase');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Ожидает', 'Main', 'director@local.host', '09.12.2026 10:00:00', '']);
        expect(
            within(screen.getAllByRole('row')[2]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['2', 'Завершено', 'Main', '', '09.12.2026 11:00:00', '']);
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.status=pending&filter.created_at.0=2026-12-01&page=2'),
        );
    });

    it('shows the create button and the update button of a pending purchase by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(purchases);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.trade.purchase.create',
                    'company.trade.purchase.show',
                    'company.trade.purchase.update',
                ])}
            >
                <PurchaseIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/company/trade/purchase/create',
        );
        expect(screen.getAllByTitle('Открыть')).toHaveLength(2);
        expect(screen.getAllByTitle('Изменить').map((link) => link.getAttribute('href'))).toEqual([
            '/company/trade/purchase/1/update',
        ]);
    });
});
