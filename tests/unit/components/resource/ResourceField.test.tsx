import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResourceField from '@/components/resource/ResourceField';

describe('ResourceField', () => {
    it('shows the field name and the value', () => {
        render(<ResourceField name="name">Larbox</ResourceField>);

        expect(screen.getByText('name')).toBeInTheDocument();
        expect(screen.getByText('Larbox')).toBeInTheDocument();
    });
});
