import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SpecificationCreatePage from '@/app/(panel)/company/product/specification/create/page';
import UserProvider from '@/components/providers/UserProvider';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('Company specification create page', () => {
    it('creates the specification and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(
            <UserProvider user={createUser(['company.product.specification.create'])}>
                <SpecificationCreatePage />
            </UserProvider>,
        );

        expect(screen.getByRole('heading', { name: 'Новая характеристика' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/company/product/specification'));
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/product/specification',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<SpecificationCreatePage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
