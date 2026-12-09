import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BrandShowPage from '@/app/(panel)/company/product/brand/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const brand = {
    id: 1,
    name: 'Brand 1',
    image_thumbs: {
        original: { raw: 'https://example.com/brand.png' },
        scaleDown_100: { raw: 'https://example.com/100/brand.png' },
        scaleDown_500: { raw: 'https://example.com/500/brand.png' },
    },
    created_at: '2026-12-09 10:00:00',
};

describe('Company brand show page', () => {
    it('requests the brand and shows it', async () => {
        vi.mocked(get).mockResolvedValue(brand);

        await renderServer(<BrandShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('company/product/brand/1');
        expect(screen.getByRole('heading', { name: 'Brand 1' })).toBeInTheDocument();
        expect(document.querySelector('img')).toHaveAttribute('src', 'https://example.com/100/brand.png');
        expect(screen.getByText('09.12.2026 10:00:00')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Изменить' })).not.toBeInTheDocument();
    });

    it('shows the update button by the permission', async () => {
        vi.mocked(get).mockResolvedValue(brand);

        await renderServer(
            <UserProvider user={createUser(['company.product.brand.update'])}>
                <BrandShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/product/brand/1/update',
        );
    });
});
