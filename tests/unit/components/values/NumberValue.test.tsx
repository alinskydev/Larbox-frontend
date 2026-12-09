import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NumberValue from '@/components/values/NumberValue';

describe('NumberValue', () => {
    it('formats the number by the locale with the decimals', async () => {
        render(await NumberValue({ value: '1234.5', decimals: 2 }));

        expect(screen.getByText('1,234.50')).toBeInTheDocument();
    });

    it('shows zero', async () => {
        render(await NumberValue({ value: 0 }));

        expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('renders nothing without a value', async () => {
        const { container } = render(await NumberValue({ value: null }));

        expect(container).toBeEmptyDOMElement();
    });
});
