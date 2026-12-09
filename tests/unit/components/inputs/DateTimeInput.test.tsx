import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import DateTimeInput from '@/components/inputs/DateTimeInput';

describe('DateTimeInput', () => {
    it('shows the API date with the time without the seconds', () => {
        render(
            <FormScope record={{ started_at: '2026-12-09 15:30:45' }}>
                <DateTimeInput name="started_at" />
            </FormScope>,
        );

        expect(screen.getByLabelText('started_at')).toHaveValue('09.12.2026 15:30');
        expect(document.querySelector('input[type="hidden"][name="started_at"]')).toHaveValue('2026-12-09 15:30');
    });
});
