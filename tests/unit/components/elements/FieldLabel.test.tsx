import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FieldLabel from '@/components/elements/FieldLabel';
import LocaleProvider from '@/components/providers/LocaleProvider';

describe('FieldLabel', () => {
    it('translates the field name', () => {
        render(
            <LocaleProvider locale="en" translations={{ 'name': 'Name' }} enums={{}}>
                <FieldLabel name="name" />
            </LocaleProvider>,
        );

        expect(screen.getByText('Name')).toBeInTheDocument();
    });
});
