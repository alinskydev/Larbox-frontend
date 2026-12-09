import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import TextInput from '@/components/inputs/TextInput';

describe('FormScope', () => {
    it('adds the prefix to the name and removes the filter prefix from the label', () => {
        render(
            <FormScope prefix="filter.">
                <TextInput name="name" />
            </FormScope>,
        );

        expect(screen.getByLabelText('name')).toHaveAttribute('name', 'filter.name');
    });

    it('replaces the row numbers in the label with an asterisk', () => {
        render(
            <FormScope prefix="rows.3.">
                <TextInput name="title" />
            </FormScope>,
        );

        expect(screen.getByLabelText('rows.*.title')).toHaveAttribute('name', 'rows.3.title');
    });

    it('takes the value and the error of the locale', () => {
        render(
            <FormScope record={{ title: { ru: 'Привет', en: 'Hello' } }} errors={{ 'title.en': ['Title error'] }}>
                <FormScope locale="en">
                    <TextInput name="title" />
                </FormScope>
            </FormScope>,
        );

        expect(screen.getByLabelText('title (EN)')).toHaveValue('Hello');
        expect(screen.getByLabelText('title (EN)')).toHaveAttribute('name', 'title.en');
        expect(screen.getByText('Title error')).toBeInTheDocument();
    });
});
