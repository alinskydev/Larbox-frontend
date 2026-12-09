import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import { sendRequest } from '@/lib/utils/actions';

describe('ResourceAction', () => {
    it('does not send the request when the confirmation is canceled', async () => {
        vi.spyOn(window, 'confirm').mockReturnValue(false);

        render(
            <ResourceAction method="DELETE" url="admin/company/company/1" confirmText="Удалить запись?">
                Delete
            </ResourceAction>,
        );

        await userEvent.click(screen.getByRole('button', { name: 'Delete' }));

        expect(window.confirm).toHaveBeenCalledWith('Удалить запись?');
        expect(sendRequest).not.toHaveBeenCalled();
    });

    it('sends the request, shows the toast and refreshes the page', async () => {
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <ResourceAction method="DELETE" url="admin/company/company/1" confirmText="Удалить запись?">
                    Delete
                </ResourceAction>
            </ToastProvider>,
        );

        await userEvent.click(screen.getByRole('button', { name: 'Delete' }));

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

        await userEvent.click(screen.getByRole('button', { name: 'Remove' }));

        expect([...vi.mocked(sendRequest).mock.calls[0]![2]]).toEqual([['product_ids.0', '5']]);
    });
});
