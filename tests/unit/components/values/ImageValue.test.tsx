import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ImageValue from '@/components/values/ImageValue';

const image = {
    original: { raw: 'https://example.com/original.jpg' },
    scaleDown_100: { webp: 'https://example.com/small.webp' },
};

describe('ImageValue', () => {
    it('shows the image by the path', () => {
        const { container } = render(<ImageValue value={image} path="original.raw" />);

        expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/original.jpg');
        expect(container.querySelector('img')).toHaveAttribute('loading', 'lazy');
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('opens the original image by the zoom button', () => {
        const { container } = render(<ImageValue value={image} hasZoom />);
        const sources = [...container.querySelectorAll('img')].map((img) => img.getAttribute('src'));

        expect(screen.getByTitle('Увеличить')).toBeInTheDocument();
        expect(sources).toEqual(['https://example.com/small.webp', 'https://example.com/original.jpg']);
    });

    it('renders nothing without a value', () => {
        const { container } = render(<ImageValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
