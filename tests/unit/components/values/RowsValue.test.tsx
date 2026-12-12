import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RowsValue from '@/components/values/RowsValue';

describe('RowsValue', () => {
    it('numbers the rows and renders the columns', () => {
        render(<RowsValue value={[{ title: 'First' }, { title: 'Second' }]} columns={{ title: (row) => row.title }} />);

        expect(screen.getByRole('columnheader', { name: '№' })).toBeInTheDocument();
        expect(screen.getByRole('columnheader', { name: 'title' })).toBeInTheDocument();
        expect(screen.getAllByRole('cell').map(({ textContent }) => textContent)).toEqual([
            '1',
            'First',
            '2',
            'Second',
        ]);
    });

    it('renders nothing for an empty list', () => {
        const { container } = render(<RowsValue value={[]} columns={{}} />);

        expect(container).toBeEmptyDOMElement();
    });
});
