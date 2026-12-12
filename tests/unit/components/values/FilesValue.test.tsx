import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FilesValue from '@/components/values/FilesValue';

describe('FilesValue', () => {
    it('numbers the links to the files', () => {
        render(<FilesValue value={['https://example.com/1.pdf', 'https://example.com/2.pdf']} />);

        expect(screen.getByRole('link', { name: 'Ссылка №1' })).toHaveAttribute('href', 'https://example.com/1.pdf');
        expect(screen.getByRole('link', { name: 'Ссылка №2' })).toHaveAttribute('target', '_blank');
    });

    it('shows nothing without files', () => {
        const { container } = render(<FilesValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
