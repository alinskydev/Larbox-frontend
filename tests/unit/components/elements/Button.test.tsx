import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Button from '@/components/elements/Button';

describe('Button', () => {
    it('does not submit a form by default', () => {
        render(<Button>Add</Button>);

        expect(screen.getByRole('button', { name: 'Add' })).toHaveAttribute('type', 'button');
    });

    it('renders a button without the href', () => {
        render(<Button type="submit">Save</Button>);

        expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'submit');
    });

    it('renders a link with the href', () => {
        render(<Button href="/admin/company/company">Back</Button>);

        expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/admin/company/company');
    });
});
