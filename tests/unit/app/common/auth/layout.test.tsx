import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AuthLayout from '@/app/common/auth/layout';
import { appName } from '@/lib/config/app';

describe('Auth layout', () => {
    it('shows the page with the logo and the language switcher', () => {
        render(
            <AuthLayout>
                <p>Page</p>
            </AuthLayout>,
        );

        expect(screen.getByText(appName)).toBeInTheDocument();
        expect(screen.getByRole('group', { name: 'Язык' })).toBeInTheDocument();
        expect(screen.getByText('Page')).toBeInTheDocument();
    });
});
