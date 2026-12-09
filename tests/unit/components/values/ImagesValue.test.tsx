import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ImagesValue from '@/components/values/ImagesValue';

const image = (name: string) => ({
    original: { raw: `https://example.com/${name}.jpg` },
    scaleDown_100: { webp: `https://example.com/${name}.webp` },
});

describe('ImagesValue', () => {
    it('shows every image', () => {
        const { container } = render(<ImagesValue value={[image('a'), image('b')]} />);
        const sources = [...container.querySelectorAll('img')].map((img) => img.getAttribute('src'));

        expect(sources).toEqual(['https://example.com/a.webp', 'https://example.com/b.webp']);
    });

    it('renders nothing for an empty list', () => {
        const { container } = render(<ImagesValue value={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
