import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import OptionCreatePage from '@/app/(panel)/company/product/option/create/page';
import UserProvider from '@/components/providers/UserProvider';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';
import { sendRequest } from '@/lib/utils/actions';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('Company option create page', () => {
    it('creates the option and returns to the list', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.option.create'])}>
                <OptionCreatePage />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Новая опция' })).toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/option'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/product/option',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await renderServer(<OptionCreatePage />);

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
