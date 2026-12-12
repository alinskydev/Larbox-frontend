import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import OptionIndexPage from '@/app/(panel)/company/product/option/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const options = {
    data: [
        {
            id: 7,
            name: { ru: 'Маленький', en: 'Small' },
            specification: { name: { ru: 'Размер', en: 'Size' } },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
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
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['7', 'Small', 'Size', '09.12.2026 10:00:00', '']);
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.name=Sm&page=2'),
        );
    });

    it('shows only the show button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(options);

        await renderServer(
            <UserProvider user={createUser(['company.product.option.show'])}>
                <OptionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/product/option/7/show');
        expect(screen.queryByRole('link', { name: 'Добавить' })).not.toBeInTheDocument();
    });
});
