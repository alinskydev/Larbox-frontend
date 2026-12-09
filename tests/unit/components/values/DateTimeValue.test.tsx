import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DateTimeValue from '@/components/values/DateTimeValue';

describe('DateTimeValue', () => {
    it('shows the API date with the time in the form format', () => {
        render(<DateTimeValue value="2026-12-09 15:30:45" />);

        expect(screen.getByText('09.12.2026 15:30:45')).toBeInTheDocument();
    });
});
