import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PanelNotFoundPage from '@/app/(panel)/not-found';
import { renderServer } from '@tests/unit/server';

describe('Panel not found page', () => {
    it('tells that the page is not found and links to the home page', async () => {
        await renderServer(<PanelNotFoundPage />);

        expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'На главную' })).toHaveAttribute('href', '/');
        expect(screen.queryByRole('main')).not.toBeInTheDocument();
    });
});
