import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { notFound } from 'next/navigation';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DebugPage from '@/app/debug/page';
import { clearEntries, getEntries, recordRequest } from '@/lib/utils/debug';

afterEach(() => {
    clearEntries();
});

describe('Debug page', () => {
    it('is not found outside the development', () => {
        vi.stubEnv('NODE_ENV', 'production');

        expect(() => render(<DebugPage />)).toThrow('NEXT_NOT_FOUND');
        expect(notFound).toHaveBeenCalled();
    });

    it('shows and clears the recorded requests in the development', async () => {
        const user = userEvent.setup();
        vi.stubEnv('NODE_ENV', 'development');
        await recordRequest('GET', 'common/system', {}, Response.json({}), 50);

        render(<DebugPage />);

        expect(await screen.findByText('common/system')).toBeInTheDocument();
        expect(notFound).not.toHaveBeenCalled();

        await user.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(await screen.findByText('Запросов пока нет')).toBeInTheDocument();
        expect(getEntries()).toHaveLength(0);
    });
});
