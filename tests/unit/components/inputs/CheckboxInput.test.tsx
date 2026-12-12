import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import CheckboxInput from '@/components/inputs/CheckboxInput';

describe('CheckboxInput', () => {
    it('is checked by the record value', () => {
        render(
            <FormScope record={{ is_active: 1 }}>
                <CheckboxInput name="is_active" />
            </FormScope>,
        );

        expect(screen.getByLabelText('is_active')).toBeChecked();
    });

    it('sends zero when unchecked', () => {
        render(<CheckboxInput name="is_active" />);

        expect(screen.getByLabelText('is_active')).not.toBeChecked();
        expect(document.querySelector('input[type="hidden"][name="is_active"]')).toHaveValue('0');
    });

    it('does not send zero when disabled', () => {
        render(<CheckboxInput name="is_active" disabled />);

        expect(document.querySelector('input[type="hidden"][name="is_active"]')).toBeDisabled();
    });
});
