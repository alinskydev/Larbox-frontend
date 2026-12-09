import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ErrorPage from '@/app/error';

describe('Error page', () => {
    it('shows the message of the error', () => {
        render(<ErrorPage error={Object.assign(new Error('Server error'), { digest: 'Server error' })} />);

        expect(screen.getByText('Server error')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Попробовать снова' })).toBeInTheDocument();
    });

    it('hides the hash of the error that Next.js puts instead of the message', () => {
        render(<ErrorPage error={Object.assign(new Error(''), { digest: '1234567890' })} />);

        expect(screen.queryByText('1234567890')).not.toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();
    });
});
