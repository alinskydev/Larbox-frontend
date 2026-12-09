import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotFoundPage from '@/app/not-found';
import { renderServer } from '@/tests/unit/server';

describe('Not found page', () => {
    it('tells that the page is not found and links to the home page', async () => {
        await renderServer(<NotFoundPage />);

        expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'На главную' })).toHaveAttribute('href', '/');
    });
});
