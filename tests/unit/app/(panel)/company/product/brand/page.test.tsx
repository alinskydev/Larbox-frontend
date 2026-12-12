import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BrandIndexPage from '@/app/(panel)/company/product/brand/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const brands = {
    data: [{ id: 1, name: 'Brand 1', image_thumbs: [], created_at: '2026-12-09 10:00:00', is_deleted: false }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company brand index page', () => {
    it('requests the brands by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(brands);

        await renderServer(
            <BrandIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Bra' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/product/brand', { 'filter.name': 'Bra' });
        expect(screen.getByLabelText('name')).toHaveValue('Bra');
        expect(screen.getByRole('link', { name: 'Сбросить' })).toHaveAttribute('href', '/company/product/brand');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', '', 'Brand 1', '09.12.2026 10:00:00', '']);
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Bra&page=2'),
        );
    });

    it('shows the create button, the row actions and the deleted filter by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(brands);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.product.brand.create',
                    'company.product.brand.update',
                    'company.product.brand.restore',
                ])}
            >
                <BrandIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute('href', '/company/product/brand/create');
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/company/product/brand/1/update');
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
    });
});
