import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PageHeader from '@/components/elements/PageHeader';
import { appName } from '@/lib/config/app';

describe('PageHeader', () => {
    it('shows the title and the back link', () => {
        render(<PageHeader title="Companies" backUrl="/admin/company/company" />);

        expect(screen.getByRole('heading', { name: 'Companies' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '← Назад' })).toHaveAttribute('href', '/admin/company/company');
        expect(document.title).toBe(`Companies | ${appName}`);
    });

    it('has no back link without the back URL', () => {
        render(<PageHeader title="Companies" />);

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
});
