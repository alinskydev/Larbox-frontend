import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import type { ApiResponse } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';

describe('ResourceAction', () => {
    it('does not send the request when the confirmation is canceled', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(false);

        render(
            <ResourceAction method="DELETE" url="admin/company/company/1" confirmText="Удалить запись?">
                Delete
            </ResourceAction>,
        );

        await user.click(screen.getByRole('button', { name: 'Delete' }));

        expect(window.confirm).toHaveBeenCalledWith('Удалить запись?');
        expect(sendRequest).not.toHaveBeenCalled();
    });

    it('sends the request, shows the toast and refreshes the page', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <ResourceAction method="DELETE" url="admin/company/company/1" confirmText="Удалить запись?">
                    Delete
                </ResourceAction>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Delete' }));

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        expect(sendRequest).toHaveBeenCalledWith(
            'DELETE',
            'admin/company/company/1',
            expect.any(FormData),
            expect.any(String),
        );
        expect(useRouter().replace).toHaveBeenCalledWith(window.location.href, { scroll: false });
    });

    it('sends the given data', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ResourceAction
                method="PATCH"
                url="company/trade/purchase/1/remove-products"
                data={{ 'product_ids.0': '5' }}
            >
                Remove
            </ResourceAction>,
        );

        await user.click(screen.getByRole('button', { name: 'Remove' }));

        expect([...vi.mocked(sendRequest).mock.calls[0]![2]]).toEqual([['product_ids.0', '5']]);
    });

    it('is disabled while the request is sending', async () => {
        const user = userEvent.setup();
        let finish: (response: ApiResponse) => void = () => {};
        vi.mocked(sendRequest).mockReturnValue(
            new Promise((resolve) => {
                finish = resolve;
            }),
        );

        render(
            <ResourceAction method="PATCH" url="admin/company/company/1/reset-daily-limit">
                Reset
            </ResourceAction>,
        );

        await user.click(screen.getByRole('button', { name: 'Reset' }));

        await waitFor(() => expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled());
        expect(sendRequest).toHaveBeenCalledTimes(1);

        finish({ ok: true, status: 200, data: {} });

        await waitFor(() => expect(screen.getByRole('button', { name: 'Reset' })).toBeEnabled());
    });

    it('shows the error and does not refresh the page when the request fails', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 400, data: { message: 'Business error' } });

        render(
            <ToastProvider>
                <ResourceAction method="PATCH" url="admin/company/company/1/reset-daily-limit">
                    Reset
                </ResourceAction>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Reset' }));

        expect(await screen.findByText('Business error')).toBeInTheDocument();
        await waitFor(() => expect(screen.getByRole('button', { name: 'Reset' })).toBeEnabled());
        expect(useRouter().replace).not.toHaveBeenCalled();
    });
});
