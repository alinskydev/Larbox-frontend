import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import InputWrapper from '@/components/inputs/particles/InputWrapper';

describe('InputWrapper', () => {
    it('shows the label, the hint and the error of the field', () => {
        render(
            <FormScope errors={{ name: ['Name error'] }}>
                <InputWrapper name="name" hint="Как в документах">
                    <input id="name" />
                </InputWrapper>
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toBeInTheDocument();
        expect(screen.getByText('Как в документах')).toBeInTheDocument();
        expect(screen.getByText('Name error')).toBeInTheDocument();
    });
});
