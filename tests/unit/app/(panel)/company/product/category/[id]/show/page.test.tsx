import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CategoryShowPage from '@/app/(panel)/company/product/category/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const category = {
    id: 4,
    name: { ru: 'Зимние', en: 'Winter', uz: 'Qishki' },
    localized_name: 'Winter',
    ancestors: [{ localized_name: 'Shoes' }, { localized_name: 'Boots' }],
    created_at: '2026-12-09 10:00:00',
};

describe('Company category show page', () => {
    it('requests the category and shows it with its parents', async () => {
        vi.mocked(get).mockResolvedValue(category);

        await renderServer(
            <CategoryShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/product/category/4');
        expect(screen.getByRole('heading', { name: 'Winter' })).toBeInTheDocument();
        expect(screen.getByText('Shoes | Boots')).toBeInTheDocument();
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(category);

        await renderServer(
            <UserProvider user={createUser(['company.product.category.update'])}>
                <CategoryShowPage params={Promise.resolve({ id: '4' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/product/category/4/update',
        );
    });
});
