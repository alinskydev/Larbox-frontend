import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Logo from '@/components/layout/Logo';
import { appName } from '@/lib/config/app';

describe('Logo', () => {
    it('shows the app name', () => {
        render(<Logo />);

        expect(screen.getByText(appName)).toBeInTheDocument();
    });
});
