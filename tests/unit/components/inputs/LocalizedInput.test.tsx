import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import TextInput from '@/components/inputs/TextInput';

describe('LocalizedInput', () => {
    it('renders the input for every language', () => {
        render(
            <FormScope record={{ name: { ru: 'Компания', en: 'Company', uz: 'Kompaniya' } }}>
                <LocalizedInput>
                    <TextInput name="name" />
                </LocalizedInput>
            </FormScope>,
        );

        expect(screen.getByLabelText('name (RU)')).toHaveValue('Компания');
        expect(screen.getByLabelText('name (EN)')).toHaveValue('Company');
        expect(screen.getByLabelText('name (UZ)')).toHaveAttribute('name', 'name.uz');
    });
});
