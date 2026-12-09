import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { notFound } from 'next/navigation';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DebugPage from '@/app/debug/page';
import { entries } from '@/lib/utils/debug';

afterEach(() => {
    entries.splice(0);
});

describe('Debug page', () => {
    it('is not found outside the development', () => {
        vi.stubEnv('NODE_ENV', 'production');

        render(<DebugPage />);

        expect(notFound).toHaveBeenCalled();
    });

    it('shows and clears the recorded requests in the development', async () => {
        vi.stubEnv('NODE_ENV', 'development');
        entries.push({
            id: '1',
            time: '10:00:00',
            method: 'GET',
            path: 'common/system',
            requestHeaders: '',
            params: '',
            status: 200,
            duration: 50,
            responseHeaders: '',
            response: '{}',
        });

        render(<DebugPage />);

        expect(await screen.findByText('common/system')).toBeInTheDocument();
        expect(notFound).not.toHaveBeenCalled();

        await userEvent.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(await screen.findByText('Запросов пока нет')).toBeInTheDocument();
        expect(entries).toHaveLength(0);
    });
});
