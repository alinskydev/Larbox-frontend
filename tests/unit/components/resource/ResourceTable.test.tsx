import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResourceTable from '@/components/resource/ResourceTable';

describe('ResourceTable', () => {
    it('renders the columns and the actions of every record', async () => {
        render(
            await ResourceTable({
                records: [
                    { id: 1, name: 'Larbox' },
                    { id: 2, name: 'Uzbekistan' },
                ],
                columns: { name: (record) => record.name },
                actions: (record) => <button>{`Open ${record.id}`}</button>,
            }),
        );

        expect(screen.getByRole('columnheader', { name: 'name' })).toBeInTheDocument();
        expect(screen.getAllByRole('cell').map(({ textContent }) => textContent)).toEqual([
            'Larbox',
            'Open 1',
            'Uzbekistan',
            'Open 2',
        ]);
        expect(screen.queryByText('Ничего не найдено')).not.toBeInTheDocument();
    });

    it('strikes through only the deleted records', async () => {
        render(
            await ResourceTable({
                records: [
                    { id: 1, name: 'Larbox', is_deleted: true },
                    { id: 2, name: 'Uzbekistan', is_deleted: false },
                ],
                columns: { name: (record) => record.name },
            }),
        );

        expect(screen.getByRole('row', { name: 'Larbox' })).toHaveClass('line-through');
        expect(screen.getByRole('row', { name: 'Uzbekistan' })).not.toHaveClass('line-through');
    });

    it('shows the empty result', async () => {
        render(await ResourceTable({ records: [], columns: { name: () => null } }));

        expect(screen.getByText('Ничего не найдено')).toBeInTheDocument();
    });
});
