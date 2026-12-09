import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import BrandNameValue from '@/app/(panel)/company/product/brand/_components/BrandNameValue';
import ToastProvider from '@/components/providers/ToastProvider';
import UserProvider from '@/components/providers/UserProvider';
import { createUser } from '@tests/unit/user';
import { sendRequest } from '@/lib/utils/actions';

const brand = { id: 1, name: 'Brand 1', is_deleted: false };

function renderWithPermission(children: ReactNode): void {
    render(
        <UserProvider user={createUser(['company.product.brand.set-name'])}>
            <ToastProvider>{children}</ToastProvider>
        </UserProvider>,
    );
}

describe('BrandNameValue', () => {
    it('saves the changed name by the set name route', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        renderWithPermission(<BrandNameValue url="company/product/brand" brand={brand} />);

        await userEvent.clear(screen.getByLabelText('name'));
        await userEvent.type(screen.getByLabelText('name'), 'New brand/1{Enter}');

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'company/product/brand/1/set-name/New%20brand%2F1',
            expect.any(FormData),
            expect.any(String),
        );
        expect(screen.getByLabelText('name')).toHaveValue('New brand/1');
    });

    it('returns the old name when the saving fails', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 400, data: { message: 'Нельзя изменять' } });

        renderWithPermission(<BrandNameValue url="company/product/brand" brand={brand} />);

        await userEvent.type(screen.getByLabelText('name'), '0{Enter}');

        expect(await screen.findByText('Нельзя изменять')).toBeInTheDocument();
        expect(screen.getByLabelText('name')).toHaveValue('Brand 1');
    });

    it('sends nothing for an unchanged or empty name', async () => {
        renderWithPermission(<BrandNameValue url="company/product/brand" brand={brand} />);

        await userEvent.click(screen.getByLabelText('name'));
        await userEvent.tab();
        await userEvent.clear(screen.getByLabelText('name'));
        await userEvent.tab();

        expect(sendRequest).not.toHaveBeenCalled();
        expect(screen.getByLabelText('name')).toHaveValue('Brand 1');
    });

    it('shows the plain name without the permission', () => {
        render(<BrandNameValue url="company/product/brand" brand={brand} />);

        expect(screen.getByText('Brand 1')).toBeInTheDocument();
        expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });

    it('shows the plain name of a deleted brand', () => {
        renderWithPermission(<BrandNameValue url="company/product/brand" brand={{ ...brand, is_deleted: true }} />);

        expect(screen.getByText('Brand 1')).toBeInTheDocument();
        expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });
});
