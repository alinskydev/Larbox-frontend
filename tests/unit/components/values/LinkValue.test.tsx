import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LinkValue from '@/components/values/LinkValue';

describe('LinkValue', () => {
    it('shows the link', () => {
        render(<LinkValue value="Larbox" href="/admin/company/company/1/show" />);

        expect(screen.getByRole('link', { name: 'Larbox' })).toHaveAttribute('href', '/admin/company/company/1/show');
    });

    it('renders nothing without a value', () => {
        const { container } = render(<LinkValue value="" href="/admin/company/company/1/show" />);

        expect(container).toBeEmptyDOMElement();
    });
});
