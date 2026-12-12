import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FileValue from '@/components/values/FileValue';

describe('FileValue', () => {
    it('opens the file in a new tab', () => {
        render(<FileValue value="https://example.com/file.pdf" />);

        expect(screen.getByRole('link', { name: 'Ссылка' })).toHaveAttribute('target', '_blank');
    });

    it('adds the number to the text', () => {
        render(<FileValue value="https://example.com/file.pdf" number={2} />);

        expect(screen.getByRole('link', { name: 'Ссылка №2' })).toBeInTheDocument();
    });

    it('renders nothing without a value', () => {
        const { container } = render(<FileValue value="" />);

        expect(container).toBeEmptyDOMElement();
    });
});
