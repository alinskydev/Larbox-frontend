import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThumbsValue, { toImages } from '@/app/(panel)/company/product/_components/ThumbsValue';

const thumbs = (name: string) => ({
    original: { raw: `https://example.com/${name}.png` },
    scaleDown_100: { raw: `https://example.com/100/${name}.png` },
    scaleDown_500: { raw: `https://example.com/500/${name}.png` },
});

describe('toImages', () => {
    it('turns one or several thumbnails into images', () => {
        const image = {
            original: { raw: 'https://example.com/a.png' },
            scaleDown_100: { webp: 'https://example.com/100/a.png' },
        };

        expect(toImages(thumbs('a'))).toEqual([image]);
        expect(toImages([thumbs('a')])).toEqual([image]);
        expect(toImages(null)).toEqual([]);
    });
});

describe('ThumbsValue', () => {
    it('shows the small thumbnail of every image', () => {
        const { container } = render(<ThumbsValue value={[thumbs('a'), thumbs('b')]} />);
        const sources = [...container.querySelectorAll('img')].map((img) => img.getAttribute('src'));

        expect(sources).toEqual(['https://example.com/100/a.png', 'https://example.com/100/b.png']);
    });

    it('opens the original image when asked', () => {
        render(<ThumbsValue value={thumbs('a')} hasZoom />);

        expect(screen.getByTitle('Увеличить')).toBeInTheDocument();
        expect(document.querySelectorAll('img')[1]).toHaveAttribute('src', 'https://example.com/a.png');
    });

    it('renders nothing without images', () => {
        const { container } = render(<ThumbsValue value={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
