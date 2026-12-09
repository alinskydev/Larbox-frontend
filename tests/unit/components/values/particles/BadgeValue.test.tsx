import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BadgeValue from '@/components/values/particles/BadgeValue';

describe('BadgeValue', () => {
    it('shows zero', () => {
        render(<BadgeValue value={0} />);

        expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('renders nothing for an empty value', () => {
        const { container } = render(<BadgeValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
