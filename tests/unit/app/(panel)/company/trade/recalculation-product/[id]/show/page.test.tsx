import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RecalculationProductShowPage from '@/app/(panel)/company/trade/recalculation-product/[id]/show/page';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

describe('Company recalculation product show page', () => {
    it('requests the recalculation with the relations and shows it', async () => {
        vi.mocked(get).mockResolvedValue({
            id: 1,
            price: 1500,
            product: { full_name: 'Milk' },
            creator: { username: 'director@local.host' },
            created_at: '2026-12-09 10:00:00',
        });

        await renderServer(
            <RecalculationProductShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/trade/recalculation-product/1', {
            'with[]': ['product', 'creator.profile'],
        });
        expect(screen.getByRole('heading', { name: 'Переоценка №:id' })).toBeInTheDocument();
        expect(screen.getByText('Milk')).toBeInTheDocument();
        expect(screen.getByText('1,500.00')).toBeInTheDocument();
        expect(screen.getByText('director@local.host')).toBeInTheDocument();
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
    });
});
