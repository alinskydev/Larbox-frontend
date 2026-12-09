import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RecordActionTypeValue from '@/app/(panel)/company/audit/record-action/_components/RecordActionTypeValue';
import LocaleProvider from '@/components/providers/LocaleProvider';

describe('RecordActionTypeValue', () => {
    it('shows the label of the type from the enums', () => {
        render(
            <LocaleProvider
                locale="ru"
                translations={{}}
                enums={{ Audit: { RecordActionType: { create: 'Создание' } } }}
            >
                <RecordActionTypeValue value="create" />
            </LocaleProvider>,
        );

        expect(screen.getByText('Создание')).toBeInTheDocument();
    });

    it('shows the type itself without the enums', () => {
        render(<RecordActionTypeValue value="auth_as" />);

        expect(screen.getByText('auth_as')).toBeInTheDocument();
    });

    it('renders nothing without a value', () => {
        const { container } = render(<RecordActionTypeValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
