import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EnumValue from '@/app/(panel)/company/trade/_components/EnumValue';
import LocaleProvider from '@/components/providers/LocaleProvider';

const enums = { Trade: { PurchaseStatus: { pending: 'Ожидает', completed: 'Завершено' } } };

describe('EnumValue', () => {
    it('shows the label of the value from the enums in its color', () => {
        render(
            <LocaleProvider locale="ru" translations={{}} enums={enums}>
                <EnumValue value="pending" module="Trade" enumName="PurchaseStatus" colors={{ 'pending': 'yellow' }} />
            </LocaleProvider>,
        );

        expect(screen.getByText('Ожидает')).toHaveClass('bg-yellow-100');
    });

    it('shows the value itself in gray without the enum', () => {
        render(<EnumValue value="pending" module="Trade" enumName="PurchaseStatus" />);

        expect(screen.getByText('pending')).toHaveClass('bg-gray-100');
    });

    it('renders nothing for an empty value', () => {
        const { container } = render(<EnumValue value={null} module="Trade" enumName="PurchaseStatus" />);

        expect(container).toBeEmptyDOMElement();
    });
});
