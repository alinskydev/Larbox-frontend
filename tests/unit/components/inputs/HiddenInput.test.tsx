import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import HiddenInput from '@/components/inputs/HiddenInput';

describe('HiddenInput', () => {
    it('takes the value from the record before the default value', () => {
        render(
            <FormScope record={{ updated_at: '2026-12-09 10:00:00' }}>
                <HiddenInput name="updated_at" defaultValue="default" />
            </FormScope>,
        );

        expect(document.querySelector('input[name="updated_at"]')).toHaveValue('2026-12-09 10:00:00');
    });

    it('takes the default value without the record value', () => {
        render(<HiddenInput name="type" defaultValue="director" />);

        expect(document.querySelector('input[name="type"]')).toHaveValue('director');
    });

    it('renders nothing without a value', () => {
        render(<HiddenInput name="updated_at" />);

        expect(document.querySelector('input[name="updated_at"]')).not.toBeInTheDocument();
    });
});
