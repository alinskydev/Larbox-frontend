import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LongTextValue from '@/components/values/LongTextValue';

describe('LongTextValue', () => {
    it('keeps the full text in the title', () => {
        render(<LongTextValue value="Long description" />);

        expect(screen.getByText('Long description')).toHaveAttribute('title', 'Long description');
    });

    it('shows nothing without the value', () => {
        const { container } = render(<LongTextValue value="" />);

        expect(container).toBeEmptyDOMElement();
    });
});
