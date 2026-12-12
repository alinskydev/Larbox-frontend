import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RecalculationProductIndexPage from '@/app/(panel)/company/trade/recalculation-product/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const recalculations = {
    data: [
        {
            id: 1,
            price: 1500,
            product: { full_name: 'Milk' },
            creator: { username: 'director@local.host' },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company recalculation product index page', () => {
    it('requests the recalculations by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(recalculations);

        await renderServer(
            <RecalculationProductIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.created_at.1': '2026-12-09' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/recalculation-product', {
            'filter.created_at.1': '2026-12-09',
            'with[]': ['product', 'creator.profile'],
        });
        expect(screen.getByLabelText('Дата создания по')).toHaveValue('09.12.2026');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute(
            'href',
            '/company/trade/recalculation-product',
        );
        expect(screen.getAllByRole('row')[1]).toHaveTextContent('1Milk1,500.00director@local.host09.12.2026 10:00:00');
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' }).getAttribute('href')).toContain(
            'filter.created_at.1=2026-12-09&page=2',
        );
    });

    it('shows the create button and the row action by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(recalculations);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.trade.recalculation-product.create',
                    'company.trade.recalculation-product.show',
                ])}
            >
                <RecalculationProductIndexPage
                    params={Promise.resolve({ id: '' })}
                    searchParams={Promise.resolve({})}
                />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/company/trade/recalculation-product/create',
        );
        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/trade/recalculation-product/1/show');
    });
});
