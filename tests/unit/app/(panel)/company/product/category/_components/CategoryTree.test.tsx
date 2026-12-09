import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CategoryTree from '@/app/(panel)/company/product/category/_components/CategoryTree';

const categories = [
    {
        id: 2,
        localized_name: 'Shoes',
        children: [
            { id: 3, localized_name: 'Boots', children: [] },
            { id: 4, localized_name: 'Sandals', is_deleted: true, children: [] },
        ],
    },
    { id: 5, localized_name: 'Bags', children: [] },
];

describe('CategoryTree', () => {
    it('shows the nested categories with links to them', () => {
        render(<CategoryTree url="company/product/category" categories={categories as never} />);

        expect(screen.getByRole('link', { name: 'Shoes' })).toHaveAttribute('href', '/company/product/category/2/show');
        expect(screen.getByRole('link', { name: 'Bags' })).toHaveAttribute('href', '/company/product/category/5/show');
        expect(screen.getByRole('link', { name: 'Boots' }).closest('ul')?.parentElement).toHaveTextContent(/^Shoes/);
        expect(screen.getAllByRole('list')).toHaveLength(2);
    });

    it('shows a deleted category crossed out without a link', () => {
        render(<CategoryTree url="company/product/category" categories={categories as never} />);

        expect(screen.queryByRole('link', { name: 'Sandals' })).not.toBeInTheDocument();
        expect(screen.getByText('Sandals')).toHaveClass('line-through');
    });

    it('renders nothing without categories', () => {
        const { container } = render(<CategoryTree url="company/product/category" categories={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
