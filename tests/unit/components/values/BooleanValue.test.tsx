import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BooleanValue from '@/components/values/BooleanValue';

describe('BooleanValue', () => {
    it('shows yes for a true value', async () => {
        render(await BooleanValue({ value: 1 }));

        expect(screen.getByText('Да')).toBeInTheDocument();
    });

    it('shows no for a false value', async () => {
        render(await BooleanValue({ value: false }));

        expect(screen.getByText('Нет')).toBeInTheDocument();
    });

    it('renders nothing without a value', async () => {
        const { container } = render(await BooleanValue({ value: null }));

        expect(container).toBeEmptyDOMElement();
    });
});
