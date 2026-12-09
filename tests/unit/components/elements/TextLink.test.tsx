import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TextLink from '@/components/elements/TextLink';

describe('TextLink', () => {
    it('renders the link', () => {
        render(<TextLink href="/admin/company/company/1/update-credential">Credential</TextLink>);

        expect(screen.getByRole('link', { name: 'Credential' })).toHaveAttribute(
            'href',
            '/admin/company/company/1/update-credential',
        );
    });
});
