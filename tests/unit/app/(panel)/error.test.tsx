import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import PanelErrorPage from '@/app/(panel)/error';

describe('Panel error page', () => {
    it('tells that the page is not loaded and retries it', async () => {
        const retry = vi.fn();

        render(<PanelErrorPage retry={retry} />);

        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: 'Попробовать снова' }));

        expect(retry).toHaveBeenCalled();
    });

    it('renders no own main landmark inside the panel', () => {
        render(<PanelErrorPage retry={vi.fn()} />);

        expect(screen.queryByRole('main')).not.toBeInTheDocument();
    });
});
