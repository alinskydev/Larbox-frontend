import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RecordActionShowPage from '@/app/(panel)/company/audit/record-action/[id]/show/page';
import LocaleProvider from '@/components/providers/LocaleProvider';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

const recordAction = {
    id: 1,
    auditable_id: 5,
    type: 'update',
    old_values: { 'Название': 'Old phone' },
    new_values: { 'Название': 'New phone' },
    creator: { username: 'director', profile: { full_name: ' ' } },
    created_at: '2026-12-09 10:00:00',
};

describe('Company record action show page', () => {
    it('requests the record action with the creator and shows the changes', async () => {
        vi.mocked(get).mockResolvedValue(recordAction);

        await renderServer(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{ Audit: { RecordActionType: { update: 'Редактирование' } } }}
            >
                <RecordActionShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </LocaleProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/audit/record-action/1', { 'with[]': ['creator.profile'] });
        expect(screen.getByRole('heading', { name: 'Действие №:id' })).toBeInTheDocument();
        expect(screen.getByText('Редактирование')).toBeInTheDocument();
        expect(screen.getByText('director')).toBeInTheDocument();
        expect(screen.getByText(/"Название": "Old phone"/)).toBeInTheDocument();
        expect(screen.getByText(/"Название": "New phone"/)).toBeInTheDocument();
    });
});
