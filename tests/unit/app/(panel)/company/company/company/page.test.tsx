import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CompanyIndexPage from '@/app/(panel)/company/company/company/page';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const companies = {
    data: [{ id: 1, name: 'Larbox', address: 'Tashkent', director: { username: 'director@local.host' } }],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company index page', () => {
    it('requests the companies by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(companies);

        await renderServer(
            <CompanyIndexPage
                params={Promise.resolve({ id: '' })}
                searchParams={Promise.resolve({ 'filter.is_root': '0' })}
            />,
        );

        expect(get).toHaveBeenCalledWith('company/company/company', {
            'filter.is_root': '0',
            'with[]': ['parent', 'subscription', 'director.profile'],
        });
        expect(screen.getByLabelText('Головные и дочерние')).toHaveValue('0');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', '', 'Larbox', '', 'Tashkent', '', 'director@local.host', '']);
        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
        expect(screen.queryByTitle('Изменить')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.is_root=0&page=2'),
        );
    });

    it('shows the row actions by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(companies);

        await renderServer(
            <UserProvider user={createUser(['company.company.company.show', 'company.company.company.update'])}>
                <CompanyIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/company/company/1/show');
        expect(screen.getByTitle('Изменить')).toHaveAttribute('href', '/company/company/company/1/update');
    });
});
