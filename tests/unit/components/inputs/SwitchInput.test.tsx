import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import SwitchInput from '@/components/inputs/SwitchInput';

describe('SwitchInput', () => {
    it('is switched by the record value and by a click', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ is_active: true }}>
                <SwitchInput name="is_active" />
            </FormScope>,
        );

        expect(screen.getByLabelText('is_active')).toBeChecked();

        await user.click(screen.getByLabelText('is_active'));

        expect(screen.getByLabelText('is_active')).not.toBeChecked();
        expect(document.querySelector('input[type="hidden"][name="is_active"]')).toHaveValue('0');
    });
});
