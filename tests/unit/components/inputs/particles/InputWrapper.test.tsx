import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FormScope from '@/components/form/FormScope';
import InputWrapper from '@/components/inputs/particles/InputWrapper';
import LocaleProvider from '@/components/providers/LocaleProvider';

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

    it('translates the label and the hint and adds the locale of the field', () => {
        render(
            <LocaleProvider
                locale="en"
                translations={{ 'name': 'Name', 'Как в документах': 'As in documents' }}
                enums={{}}
            >
                <FormScope locale="en">
                    <InputWrapper name="name" hint="Как в документах">
                        <input id="name" />
                    </InputWrapper>
                </FormScope>
            </LocaleProvider>,
        );

        expect(screen.getByText('As in documents')).toBeInTheDocument();
        expect(document.querySelector('label')).toHaveTextContent('Name (EN)');
    });
});
