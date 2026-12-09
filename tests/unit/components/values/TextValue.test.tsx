import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TextValue from '@/components/values/TextValue';

describe('TextValue', () => {
    it('shows zero', () => {
        render(<TextValue value={0} />);

        expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('renders nothing for an empty text', () => {
        const { container } = render(<TextValue value="" />);

        expect(container).toBeEmptyDOMElement();
    });
});
