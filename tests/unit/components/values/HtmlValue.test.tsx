import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HtmlValue from '@/components/values/HtmlValue';

describe('HtmlValue', () => {
    it('renders the HTML in the sandboxed frame', () => {
        const { container } = render(<HtmlValue value="<p>Text</p>" />);
        const frame = container.querySelector('iframe');

        expect(frame).toHaveAttribute('srcdoc', expect.stringContaining('<p>Text</p>'));
        expect(frame).toHaveAttribute(
            'srcdoc',
            expect.stringContaining(`content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'"`),
        );
        expect(frame).toHaveAttribute('sandbox');
        expect(frame).not.toHaveAttribute('sandbox', expect.stringContaining('allow-scripts'));
    });

    it('renders nothing without a value', () => {
        const { container } = render(<HtmlValue value="" />);

        expect(container).toBeEmptyDOMElement();
    });
});
