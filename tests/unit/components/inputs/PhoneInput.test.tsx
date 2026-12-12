import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import FormScope from '@/components/form/FormScope';
import PhoneInput from '@/components/inputs/PhoneInput';

describe('PhoneInput', () => {
    it('shows the API phone without the country code', () => {
        render(
            <FormScope record={{ phone: '998901234567' }}>
                <PhoneInput name="phone" />
            </FormScope>,
        );

        expect(screen.getByLabelText('phone')).toHaveValue('90 123 45 67');
        expect(document.querySelector('input[type="hidden"][name="phone"]')).toHaveValue('998901234567');
    });

    it('puts the spaces while typing and sends the phone with the country code', async () => {
        const user = userEvent.setup();
        render(<PhoneInput name="phone" />);

        await user.type(screen.getByLabelText('phone'), '901234567');

        expect(screen.getByLabelText('phone')).toHaveValue('90 123 45 67');
        expect(document.querySelector('input[type="hidden"][name="phone"]')).toHaveValue('998901234567');
    });

    it('sends an empty value without the country code when the phone is erased', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ phone: '998901234567' }}>
                <PhoneInput name="phone" />
            </FormScope>,
        );

        await user.clear(screen.getByLabelText('phone'));

        expect(document.querySelector('input[type="hidden"][name="phone"]')).toHaveValue('');
    });

    it('does not send the phone when disabled', () => {
        render(<PhoneInput name="phone" disabled />);

        expect(document.querySelector('input[type="hidden"][name="phone"]')).toBeDisabled();
    });

    it('ignores the digits after the ninth one', async () => {
        const user = userEvent.setup();
        render(<PhoneInput name="phone" />);

        await user.type(screen.getByLabelText('phone'), '9012345678');

        expect(screen.getByLabelText('phone')).toHaveValue('90 123 45 67');
    });

    it('puts the cursor at the end when the browser does not give its position', () => {
        render(<PhoneInput name="phone" />);

        const input = screen.getByLabelText<HTMLInputElement>('phone');
        const setSelectionRange = vi.spyOn(input, 'setSelectionRange');
        Object.defineProperty(input, 'selectionEnd', { get: () => null });

        fireEvent.change(input, { target: { value: '901234567' } });

        expect(input).toHaveValue('90 123 45 67');
        expect(setSelectionRange).toHaveBeenCalledWith(12, 12);
    });
});
