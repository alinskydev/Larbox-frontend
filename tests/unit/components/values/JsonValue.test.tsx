import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JsonValue from '@/components/values/JsonValue';

describe('JsonValue', () => {
    it('shows the formatted JSON', () => {
        const { container } = render(<JsonValue value={{ id: 1 }} />);

        expect(container.querySelector('pre')?.textContent).toBe('{\n    "id": 1\n}');
    });

    it('shows nothing without the value', () => {
        const { container } = render(<JsonValue value={null} />);

        expect(container).toBeEmptyDOMElement();
    });
});
