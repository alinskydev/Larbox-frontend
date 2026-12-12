import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ErrorPage from '@/app/error';

describe('Error page', () => {
    it('shows the message of the error and retries the page', async () => {
        const user = userEvent.setup();
        const retry = vi.fn();

        render(
            <ErrorPage error={Object.assign(new Error('Server error'), { digest: 'Server error' })} retry={retry} />,
        );

        expect(screen.getByText('Server error')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Попробовать снова' }));

        expect(retry).toHaveBeenCalled();
    });

    it('hides the hash of the error that Next.js puts instead of the message', () => {
        render(<ErrorPage error={Object.assign(new Error(''), { digest: '1234567890' })} retry={vi.fn()} />);

        expect(screen.queryByText('1234567890')).not.toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();
    });

    it('shows no empty message for the error without the digest', () => {
        const { container } = render(<ErrorPage error={new Error('Client error')} retry={vi.fn()} />);

        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Попробовать снова' })).toBeInTheDocument();
        expect(container.querySelector('p')).not.toBeInTheDocument();
    });
});
