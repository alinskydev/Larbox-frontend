import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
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

    it('does not send the date when disabled', () => {
        render(<DateInput name="date" disabled />);

        expect(document.querySelector('input[type="hidden"][name="date"]')).toBeDisabled();
    });

    it('puts the separators while typing', async () => {
        const user = userEvent.setup();
        render(<DateInput name="date" />);

        await user.type(screen.getByLabelText('date'), '09122026');

        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
        expect(document.querySelector('input[type="hidden"][name="date"]')).toHaveValue('2026-12-09');
    });

    it('adds a zero to a single digit before a separator', async () => {
        const user = userEvent.setup();
        render(<DateInput name="date" />);

        await user.type(screen.getByLabelText('date'), '9.12.2026');

        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
    });

    it('ignores the digits beyond the format', async () => {
        const user = userEvent.setup();
        render(<DateInput name="date" />);

        await user.type(screen.getByLabelText('date'), '091220261');

        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
    });

    it('does not format the text while erasing', async () => {
        const user = userEvent.setup();
        render(<DateInput name="date" />);

        await user.type(screen.getByLabelText('date'), '09122026{Backspace}{Backspace}{Backspace}{Backspace}');

        expect(screen.getByLabelText('date')).toHaveValue('09.12.');
    });

    it('formats the time', async () => {
        const user = userEvent.setup();
        render(<DateInput name="datetime" hasTime />);

        await user.type(screen.getByLabelText('datetime'), '091220261530');

        expect(screen.getByLabelText('datetime')).toHaveValue('09.12.2026 15:30');
        expect(document.querySelector('input[type="hidden"][name="datetime"]')).toHaveValue('2026-12-09 15:30');
    });

    it('opens the calendar and takes the picked date', async () => {
        const user = userEvent.setup();
        render(<DateInput name="date" />);

        const picker = document.querySelector<HTMLInputElement>('input[type="date"]')!;
        picker.showPicker = vi.fn();

        await user.click(screen.getByTitle('Открыть календарь'));
        fireEvent.change(picker, { target: { value: '2026-12-09' } });

        expect(picker.showPicker).toHaveBeenCalled();
        expect(screen.getByLabelText('date')).toHaveValue('09.12.2026');
        expect(picker).toHaveValue('2026-12-09');
    });

    it('takes the picked date with the time', () => {
        render(<DateInput name="datetime" hasTime />);

        fireEvent.change(document.querySelector('input[type="datetime-local"]')!, {
            target: { value: '2026-12-09T15:30' },
        });

        expect(screen.getByLabelText('datetime')).toHaveValue('09.12.2026 15:30');
        expect(document.querySelector('input[type="hidden"][name="datetime"]')).toHaveValue('2026-12-09 15:30');
    });
});
