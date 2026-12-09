import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HtmlValue from '@/components/values/HtmlValue';

describe('HtmlValue', () => {
    it('renders the HTML in the sandboxed frame', () => {
        const { container } = render(<HtmlValue value="<p>Text</p>" />);
        const frame = container.querySelector('iframe');

        expect(frame?.getAttribute('srcdoc')).toContain('<p>Text</p>');
        expect(frame).toHaveAttribute('sandbox');
        expect(frame?.getAttribute('sandbox')).not.toContain('allow-scripts');
    });

    it('renders nothing without a value', () => {
        const { container } = render(<HtmlValue value="" />);

        expect(container).toBeEmptyDOMElement();
    });
});
