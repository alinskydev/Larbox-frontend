import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SpecificationShowPage from '@/app/(panel)/company/product/specification/[id]/show/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { get } from '@/lib/utils/api';

const specification = {
    id: 1,
    name: { ru: 'Размер', en: 'Size' },
    description: { ru: null, en: 'Size of the product' },
    created_at: '2026-12-09 10:00:00',
};

describe('Company specification show page', () => {
    it('requests the specification and shows it in the current language', async () => {
        vi.mocked(get).mockResolvedValue(specification);

        await renderServer(
            <SpecificationShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(get).toHaveBeenCalledWith('company/product/specification/1');
        expect(screen.getByRole('heading', { name: 'Size' })).toBeInTheDocument();
        expect(screen.getByText('Size of the product')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Опции' })).not.toBeInTheDocument();
    });

    it('shows the options and update buttons by the permissions', async () => {
        vi.mocked(get).mockResolvedValue(specification);

        await renderServer(
            <UserProvider user={createUser(['company.product.option.index', 'company.product.specification.update'])}>
                <SpecificationShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('link', { name: 'Опции' })).toHaveAttribute(
            'href',
            '/company/product/option?filter.specification_id=1',
        );
        expect(screen.getByRole('link', { name: 'Изменить' })).toHaveAttribute(
            'href',
            '/company/product/specification/1/update',
        );
    });

    it('shows an empty title without the name in the current language', async () => {
        vi.mocked(get).mockResolvedValue({ ...specification, name: { ru: 'Размер' } });

        await renderServer(
            <SpecificationShowPage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
        );

        expect(screen.getByRole('heading', { level: 1 })).toBeEmptyDOMElement();
    });
});
