import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLinkStatus } from 'next/link';
import { describe, expect, it, vi } from 'vitest';
import LinkStatus from '@/components/elements/LinkStatus';

vi.mock('next/link', () => ({ useLinkStatus: vi.fn() }));

describe('LinkStatus', () => {
    it('dims the content and shows the loading bar while the navigation is pending', () => {
        vi.mocked(useLinkStatus).mockReturnValue({ pending: true });

        render(<LinkStatus>Companies</LinkStatus>);

        expect(screen.getByText('Companies')).toHaveClass('opacity-60');
        expect(screen.getByRole('progressbar', { name: 'Загрузка…' })).toBeInTheDocument();
    });

    it('shows the content as is without a navigation', () => {
        vi.mocked(useLinkStatus).mockReturnValue({ pending: false });

        render(<LinkStatus>Companies</LinkStatus>);

        expect(screen.getByText('Companies')).not.toHaveAttribute('class');
        expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    });

    it('blocks clicks while the navigation is pending', async () => {
        const user = userEvent.setup();
        vi.mocked(useLinkStatus).mockReturnValue({ pending: true });
        const onClick = vi.fn();

        render(
            <>
                <LinkStatus>Companies</LinkStatus>
                <button onClick={onClick}>Save</button>
            </>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(onClick).not.toHaveBeenCalled();
    });

    it('allows clicks without a navigation', async () => {
        const user = userEvent.setup();
        vi.mocked(useLinkStatus).mockReturnValue({ pending: false });
        const onClick = vi.fn();

        render(
            <>
                <LinkStatus>Companies</LinkStatus>
                <button onClick={onClick}>Save</button>
            </>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
