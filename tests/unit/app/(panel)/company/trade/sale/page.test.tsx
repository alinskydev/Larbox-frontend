import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SaleIndexPage from '@/app/(panel)/company/trade/sale/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const enums = { Trade: { SaleStatus: { completed: 'Завершено', fully_cancelled: 'Полностью отменено' } } };

const sales = {
    data: [
        {
            id: 1,
            status: 'completed',
            stock: { name: 'Main' },
            creator: { username: 'director@local.host' },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company sale index page', () => {
    it('requests the sales by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(sales);

        await renderServer(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <SaleIndexPage
                    params={Promise.resolve({ id: '' })}
                    searchParams={Promise.resolve({ 'filter.status': 'fully_cancelled' })}
                />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/trade/sale', {
            'filter.status': 'fully_cancelled',
            'with[]': ['stock', 'creator.profile'],
        });
        expect(screen.getByLabelText('status')).toHaveValue('fully_cancelled');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/company/trade/sale');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Завершено', 'Main', 'director@local.host', '09.12.2026 10:00:00', '']);
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.status=fully_cancelled&page=2'),
        );
    });

    it('shows the create button and the row action by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(sales);

        await renderServer(
            <UserProvider user={createUser(['company.trade.sale.create', 'company.trade.sale.show'])}>
                <SaleIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/company/trade/sale/create');
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/sale/1/show');
    });
});
