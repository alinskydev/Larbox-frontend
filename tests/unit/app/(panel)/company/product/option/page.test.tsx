import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import OptionIndexPage from '@/app/(panel)/company/product/option/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const options = {
    data: [
        {
            id: 7,
            name: { ru: 'Маленький', en: 'Small' },
            specification: { name: { ru: 'Размер', en: 'Size' } },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 1, total: 1 },
};

describe('Company option index page', () => {
    it('requests the options with their specifications by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(options);

        await renderServer(
            <OptionIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.name': 'Sm' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/product/option', {
            'filter.name': 'Sm',
            'with[]': ['specification'],
        });
        expect(screen.getByLabelText('name')).toHaveValue('Sm');
        expect(screen.getAllByRole('row')[1]).toHaveTextContent('SmallSize09.12.2026 10:00:00');
    });

    it('shows the create button and the row actions by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(options);

        await renderServer(
            <UserProvider user={createUser(['company.product.option.create', 'company.product.option.update'])}>
                <OptionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Добавить' })).toHaveAttribute(
            'href',
            '/company/product/option/create',
        );
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/company/product/option/7/update');
        expect(screen.queryByTitle('Удалить')).not.toBeInTheDocument();
    });
});
