import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DateValue from '@/components/values/DateValue';

describe('DateValue', () => {
    it('shows the API date in the form format without the time', () => {
        render(<DateValue value="2026-12-09 15:30:45" />);

        expect(screen.getByText('09.12.2026')).toBeInTheDocument();
    });

    it('shows the time with the seconds', () => {
        render(<DateValue value="2026-12-09 15:30:45" hasTime />);

        expect(screen.getByText('09.12.2026 15:30:45')).toBeInTheDocument();
    });

    it('renders nothing without a value', () => {
        const { container } = render(<DateValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
