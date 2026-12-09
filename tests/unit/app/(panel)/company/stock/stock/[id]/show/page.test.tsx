import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StockShowPage from '@/app/(panel)/company/stock/stock/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const stock = {
    id: 1,
    name: 'Main',
    creator: { username: 'director@local.host' },
    created_at: '2026-12-09 10:00:00',
};

describe('Company stock show page', () => {
    it('requests the stock with the creator and shows it', async () => {
        vi.mocked(get).mockResolvedValue(stock);

        await renderServer(<StockShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('company/stock/stock/1', { 'with[]': ['creator.profile'] });
        expect(screen.getByRole('heading', { name: 'Main' })).toBeInTheDocument();
        expect(screen.getByText('director@local.host')).toBeInTheDocument();
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Остатки' })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the buttons by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(stock);

        await renderServer(
            <UserProvider user={createUser(['company.stock.product.index', 'company.stock.stock.update'])}>
                <StockShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Остатки' })).toHaveAttribute(
            'href',
            '/company/stock/product?filter.stock_id=1',
        );
        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute('href', '/company/stock/stock/1/update');
    });
});
