import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RecordActionIndexPage from '@/app/(panel)/company/audit/record-action/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import UserProvider from '@/components/providers/UserProvider';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

const recordActions = {
    data: [
        {
            id: 1,
            auditable_id: 5,
            type: 'create',
            creator: { username: 'director', profile: { full_name: 'John Smith' } },
            created_at: '2026-12-09 10:00:00',
        },
    ],
    meta: { current_page: 1, last_page: 2, total: 1 },
};

describe('Company record action index page', () => {
    it('requests the record actions by the filters and shows them', async () => {
        vi.mocked(get).mockResolvedValue(recordActions);

        await renderServer(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{ Audit: { RecordActionType: { create: 'Создание' } } }}
            >
                <RecordActionIndexPage
                    params={Promise.resolve({ id: '' })}
                    searchParams={Promise.resolve({ 'filter.auditable_type': 'product', 'filter.type': 'create' })}
                />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/audit/record-action', {
            'filter.auditable_type': 'product',
            'filter.type': 'create',
            'with[]': ['creator.profile'],
        });
        expect(screen.getByLabelText('auditable_type')).toHaveValue('product');
        expect(screen.getByLabelText('type')).toHaveValue('create');
        expect(
            within(screen.getAllByRole('row')[1]!)
                .getAllByRole('cell')
                .map(({ textContent }) => textContent),
        ).toEqual(['1', 'Создание', '5', 'John Smith', '09.12.2026 10:00:00', '']);
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('filter.auditable_type=product&filter.type=create&page=2'),
        );
    });

    it('shows the username of the creator without a profile', async () => {
        vi.mocked(get).mockResolvedValue({
            ...recordActions,
            data: [{ ...recordActions.data[0], creator: { username: 'director' } }],
        });

        await renderServer(
            <RecordActionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />,
        );

        expect(within(screen.getAllByRole('row')[1]!).getAllByRole('cell')[3]).toHaveTextContent('director');
    });

    it('shows the row action by the permission', async () => {
        vi.mocked(get).mockResolvedValue(recordActions);

        await renderServer(
            <UserProvider user={createUser(['company.audit.record-action.show'])}>
                <RecordActionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByTitle('Открыть')).toHaveAttribute('href', '/company/audit/record-action/1/show');
    });

    it('hides the row action from the user without the permission', async () => {
        vi.mocked(get).mockResolvedValue(recordActions);

        await renderServer(
            <RecordActionIndexPage params={Promise.resolve({ id: '' })} searchParams={Promise.resolve({})} />,
        );

        expect(screen.queryByTitle('Открыть')).not.toBeInTheDocument();
    });
});
