import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import TimeInput from '@/components/inputs/TimeInput';

describe('TimeInput', () => {
    it('cuts the seconds of the API time', () => {
        render(
            <FormScope record={{ time: '15:30:00' }}>
                <TimeInput name="time" />
            </FormScope>,
        );

        expect(screen.getByLabelText('time')).toHaveValue('15:30');
    });

    it('takes the default value without the record value', () => {
        render(<TimeInput name="time" defaultValue="09:00" />);

        expect(screen.getByLabelText('time')).toHaveValue('09:00');
    });
});
