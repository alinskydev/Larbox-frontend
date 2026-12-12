import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import OptionShowPage from '@/app/(panel)/company/product/option/[id]/show/page';
import { renderServer } from '@tests/unit/server';
import { get } from '@/lib/utils/api';

const option = {
    id: 7,
    name: { ru: 'Маленький', en: 'Small' },
    specification: { name: { ru: 'Размер', en: 'Size' } },
    created_at: '2026-12-09 10:00:00',
};

describe('Company option show page', () => {
    it('requests the option with its specification and shows them', async () => {
        vi.mocked(get).mockResolvedValue(option);

        await renderServer(<OptionShowPage params={Promise.resolve({ id: '7' })} searchParams={Promise.resolve({})} />);

        expect(get).toHaveBeenCalledWith('company/product/option/7', { 'with[]': ['specification'] });
        expect(screen.getByRole('heading', { name: 'Small' })).toBeInTheDocument();
        expect(screen.getByText('Size')).toBeInTheDocument();
    });

    it('shows an empty title without the name in the current language', async () => {
        vi.mocked(get).mockResolvedValue({ ...option, name: { ru: 'Маленький' } });

        await renderServer(<OptionShowPage params={Promise.resolve({ id: '7' })} searchParams={Promise.resolve({})} />);

        expect(screen.getByRole('heading', { level: 1 })).toBeEmptyDOMElement();
    });
});
