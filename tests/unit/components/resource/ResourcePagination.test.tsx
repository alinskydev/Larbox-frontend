import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResourcePagination from '@/components/resource/ResourcePagination';

describe('ResourcePagination', () => {
    it('keeps the params in the links to the pages', async () => {
        render(
            await ResourcePagination({
                params: { 'filter.name': 'Larbox', page: '2' },
                meta: { current_page: 2, last_page: 3, total: 25 },
            }),
        );

        expect(screen.getByText('Всего: 25')).toBeInTheDocument();
        expect(screen.getByText('2 / 3')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: '←' })).toHaveAttribute(
            'href',
            expect.stringContaining('?filter.name=Larbox&page=1'),
        );
        expect(screen.getByRole('link', { name: '→' })).toHaveAttribute(
            'href',
            expect.stringContaining('?filter.name=Larbox&page=3'),
        );
    });

    it('has no links outside the pages', async () => {
        render(await ResourcePagination({ params: {}, meta: { current_page: 1, last_page: 1, total: 5 } }));

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
});
