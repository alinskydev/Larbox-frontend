import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import TextInput from '@/components/inputs/TextInput';

describe('TextInput', () => {
    it('takes the value from the record of the form', () => {
        render(
            <FormScope record={{ director: { username: 'director@local.host' } }}>
                <TextInput name="director.username" />
            </FormScope>,
        );

        expect(screen.getByLabelText('director.username')).toHaveValue('director@local.host');
    });

    it('shows the label from the prop', () => {
        render(<TextInput name="name" label="Название" />);

        expect(screen.getByLabelText('Название')).toBeInTheDocument();
    });

    it('shows only the error of its own field', () => {
        render(
            <FormScope errors={{ name: ['Name error'], address: ['Address error'] }}>
                <TextInput name="name" />
            </FormScope>,
        );

        expect(screen.getByText('Name error')).toBeInTheDocument();
        expect(screen.queryByText('Address error')).not.toBeInTheDocument();
    });
});
