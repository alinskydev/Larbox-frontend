import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import TextareaInput from '@/components/inputs/TextareaInput';

describe('TextareaInput', () => {
    it('takes the value from the record', () => {
        render(
            <FormScope record={{ description: 'First line\nSecond line' }}>
                <TextareaInput name="description" />
            </FormScope>,
        );

        expect(screen.getByLabelText('description')).toHaveValue('First line\nSecond line');
    });
});
