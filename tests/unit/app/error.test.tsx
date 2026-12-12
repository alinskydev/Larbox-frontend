import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ErrorPage from '@/app/error';

describe('Error page', () => {
    it('tells that the page is not loaded and retries it', async () => {
        const retry = vi.fn();

        render(<ErrorPage retry={retry} />);

        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: 'Попробовать снова' }));

        expect(retry).toHaveBeenCalled();
    });
});
