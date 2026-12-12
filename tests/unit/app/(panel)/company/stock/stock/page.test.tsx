import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StockIndexPage from '@/app/(panel)/company/stock/stock/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const stocks = {
    data: [{ id: 1, name: 'Main', product_quantity: '4.200', created_at: '2026-12-09 10:00:00' }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company stock index page', () => {
    it('requests the stocks with the product quantity by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(stocks);

        await renderServer(
            <StockIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Ma' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/stock/stock', {
            'filter.name': 'Ma',
            'show[]': ['product_quantity'],
        });
        expect(screen.getByLabelText('name')).toHaveValue('Ma');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/company/stock/stock');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Main', '4.20', '09.12.2026 10:00:00', '']);
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Ma&page=2'),
        );
    });

    it('shows the create button, the row actions and the deleted filter by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(stocks);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.stock.stock.create',
                    'company.stock.stock.show',
                    'company.stock.stock.restore',
                ])}
            >
                <StockIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/company/stock/stock/create');
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/stock/stock/1/show');
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
});
