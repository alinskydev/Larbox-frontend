import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import LocaleProvider from '@/components/providers/LocaleProvider';
import ToastProvider, { useToast } from '@/components/providers/ToastProvider';

function ShowButtons(): ReactNode {
    const toast = useToast();

    return (
        <>
            <button onClick={() => toast('Изменения сохранены')}>Show</button>
            <button onClick={() => toast('Нет связи с сервером', 'error')}>Show error</button>
        </>
    );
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
                    <ShowButtons />
                </ToastProvider>
            </LocaleProvider>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Show' }));

        expect(screen.getByText('Changes saved')).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();

        act(() => vi.advanceTimersByTime(6000));

        expect(screen.queryByText('Changes saved')).not.toBeInTheDocument();
    });

    it('shows the error as an alert and hides it after 5 seconds', () => {
        vi.useFakeTimers();

        render(
            <ToastProvider>
                <ShowButtons />
            </ToastProvider>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Show error' }));

        act(() => vi.advanceTimersByTime(4999));

        expect(screen.getByRole('alert')).toHaveTextContent('Нет связи с сервером');

        act(() => vi.advanceTimersByTime(1));

        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('closes the error by the close button', () => {
        render(
            <ToastProvider>
                <ShowButtons />
            </ToastProvider>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Show error' }));
        fireEvent.click(screen.getByTitle('Закрыть'));

        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
});
