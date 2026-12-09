import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import DateInput from '@/components/inputs/DateInput';

describe('DateInput', () => {
    it('shows the API date in the form format and sends it back in the API format', () => {
        render(
            <FormScope record={{ date: '2026-12-09' }}>
                <DateInput name="date" />
            </FormScope>,
        );

        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
        expect(document.querySelector('input[type="hidden"][name="date"]')).toHaveValue('2026-12-09');
    });

    it('puts the separators while typing', async () => {
        render(<DateInput name="date" />);

        await userEvent.type(screen.getByLabelText('date'), '09122026');

        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
        expect(document.querySelector('input[type="hidden"][name="date"]')).toHaveValue('2026-12-09');
    });

    it('adds a zero to a single digit before a separator', async () => {
        render(<DateInput name="date" />);

        await userEvent.type(screen.getByLabelText('date'), '9.12.2026');

        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
    });

    it('formats the time', async () => {
        render(<DateInput name="datetime" hasTime />);

        await userEvent.type(screen.getByLabelText('datetime'), '091220261530');

        expect(screen.getByLabelText('datetime')).toHaveValue('09.12.2026 15:30');
        expect(document.querySelector('input[type="hidden"][name="datetime"]')).toHaveValue('2026-12-09 15:30');
    });
});
