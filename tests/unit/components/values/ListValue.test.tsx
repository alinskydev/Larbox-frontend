import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ListValue from '@/components/values/ListValue';

describe('ListValue', () => {
    it('shows every item', () => {
        render(<ListValue value={['sale', 'new']} />);

        expect(screen.getByText('sale')).toBeInTheDocument();
        expect(screen.getByText('new')).toBeInTheDocument();
    });

    it('renders nothing for an empty list', () => {
        const { container } = render(<ListValue value={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
