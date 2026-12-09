import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import OptionUpdatePage from '@/app/(panel)/company/product/option/[id]/update/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { searchRecords, sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

const option = { id: 7, specification_id: 1, name: { ru: 'Маленький', en: 'Small' } };

describe('Company option update page', () => {
    it('fills the form and saves the option', async () => {
        vi.mocked(get).mockResolvedValue(option);
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 1, name: 'Size' }] });
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.option.update'])}>
                <OptionUpdatePage params={Promise.resolve({ id: '7' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(get).toHaveBeenCalledWith('company/product/option/7');
        expect(screen.getByRole('heading', { name: 'Small' })).toBeInTheDocument();
        expect(screen.getByLabelText('name (EN)')).toHaveValue('Small');
        expect(await screen.findByPlaceholderText('Size')).toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/option'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'company/product/option/7',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        vi.mocked(get).mockResolvedValue(option);

        await renderServer(
            <OptionUpdatePage params={Promise.resolve({ id: '7' })} searchParams={Promise.resolve({})} />,
        );

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });

    it('shows an empty title without the name in the current language', async () => {
        vi.mocked(get).mockResolvedValue({ ...option, name: { ru: 'Маленький' } });
        vi.mocked(searchRecords).mockResolvedValue({ ok: true, status: 200, data: [{ id: 1, name: 'Size' }] });

        await renderServer(
            <UserProvider user={createUser(['company.product.option.update'])}>
                <OptionUpdatePage params={Promise.resolve({ id: '7' })} searchParams={Promise.resolve({})} />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { level: 1 })).toBeEmptyDOMElement();
    });
});
