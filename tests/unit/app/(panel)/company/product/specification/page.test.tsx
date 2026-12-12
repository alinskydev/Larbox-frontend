import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SpecificationIndexPage from '@/app/(panel)/company/product/specification/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const specifications = {
    data: [
        {
            id: 1,
            name: { ru: 'Размер', en: 'Size' },
            description: { ru: null, en: 'Size of the product' },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company specification index page', () => {
    it('requests the specifications by the filters and shows them in the current language', async () => {
        vi.mocked(get).mockResolvedValue(specifications);

        await renderServer(
            <SpecificationIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Si' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/product/specification', { 'filter.name': 'Si' });
        expect(screen.getByLabelText('name')).toHaveValue('Si');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Size', 'Size of the product', '09.12.2026 10:00:00', '']);
        expect(screen.queryByLabelText('Удалённые записи')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Si&page=2'),
        );
    });

    it('shows the create button, the row actions and the deleted filter by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(specifications);

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.product.specification.create',
                    'company.product.specification.delete',
                    'company.product.specification.restore',
                ])}
            >
                <SpecificationIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/company/product/specification/create',
        );
        expect(screen.getByTitle('Удалить')).toBeInTheDocument();
        expect(screen.getByLabelText('Удалённые записи')).toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
    });
});
