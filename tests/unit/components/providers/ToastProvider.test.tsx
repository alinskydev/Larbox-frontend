import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import LocaleProvider from '@/components/providers/LocaleProvider';
import ToastProvider, { useToast } from '@/components/providers/ToastProvider';

function ShowButton(): ReactNode {
    const toast = useToast();

    return <button onClick={() => toast('Изменения сохранены')}>Show</button>;
}

afterEach(() => {
    vi.useRealTimers();
});

describe('ToastProvider', () => {
    it('shows the translated toast and hides it after 6 seconds', () => {
        vi.useFakeTimers();

        render(
            <LocaleProvider locale="en" translations={{ 'Изменения сохранены': 'Changes saved' }} enums={{}}>
                <ToastProvider>
                    <ShowButton />
                </ToastProvider>
            </LocaleProvider>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Show' }));

        expect(screen.getByText('Changes saved')).toBeInTheDocument();

        act(() => vi.advanceTimersByTime(6000));

        expect(screen.queryByText('Changes saved')).not.toBeInTheDocument();
    });
});
