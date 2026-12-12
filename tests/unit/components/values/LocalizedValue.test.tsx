import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LocalizedValue from '@/components/values/LocalizedValue';

describe('LocalizedValue', () => {
    it('shows the value of the current locale', async () => {
        render(await LocalizedValue({ value: { ru: 'Компания', en: 'Company' } }));

        expect(screen.getByText('Company')).toBeInTheDocument();
    });

    it('shows nothing without the value', async () => {
        const { container } = render(await LocalizedValue({ value: null }));

        expect(container).toBeEmptyDOMElement();
    });
});
