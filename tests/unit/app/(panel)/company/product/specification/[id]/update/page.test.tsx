import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SpecificationUpdatePage from '@/app/(panel)/company/product/specification/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const specification = {
    id: 1,
    name: { ru: 'Размер', en: 'Size' },
    description: { ru: null, en: null },
    options: [{ id: 7, name: { ru: 'Маленький', en: 'Small' } }],
};

describe('Company specification update page', () => {
    it('fills the form with the options of the specification and saves it', async () => {
        const user = userEvent.setup();
        vi.mocked(get).mockResolvedValue(specification);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.specification.update'])}>
                <SpecificationUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/product/specification/1', { 'with[]': ['options'] });
        expect(screen.getByRole('heading', { name: 'Size' })).toBeInTheDocument();
        expect(screen.getByLabelText('name (EN)')).toHaveValue('Size');
        expect(screen.getByLabelText('options.*.name (EN)')).toHaveValue('Small');

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/specification'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/product/specification/1',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(specification);

        await expect(
            renderServer(
                <SpecificationUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />,
            ),
        ).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });

    it('shows an empty title without the name in the current language', async () => {
        vi.mocked(get).mockResolvedValue({ ...specification, name: { ru: 'Размер' } });

        await renderServer(
            <UserProvider user={createUser(['company.product.specification.update'])}>
                <SpecificationUpdatePage params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { level: 1 })).toBeEmptyDOMElement();
    });
});
