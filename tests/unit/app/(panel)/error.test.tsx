import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import PanelErrorPage from '@/app/(panel)/error';

describe('Panel error page', () => {
    it('shows the message of the error and retries the page', async () => {
        const user = userEvent.setup();
        const retry = vi.fn();

        render(
            <PanelErrorPage
                error={Object.assign(new Error('Server error'), { digest: 'Server error' })}
                retry={retry}
            />,
        );

        expect(screen.getByText('Server error')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Попробовать снова' }));

        expect(retry).toHaveBeenCalled();
    });

    it('hides the hash of the error that Next.js puts instead of the message', () => {
        render(<PanelErrorPage error={Object.assign(new Error(''), { digest: '1234567890' })} retry={vi.fn()} />);

        expect(screen.queryByText('1234567890')).not.toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Не удалось загрузить страницу' })).toBeInTheDocument();
    });

    it('renders no own main landmark inside the panel', () => {
        render(<PanelErrorPage error={new Error('Client error')} retry={vi.fn()} />);

        expect(screen.queryByRole('main')).not.toBeInTheDocument();
    });
});
