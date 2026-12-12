import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import ResourceDownloadButton from '@/components/resource/buttons/ResourceDownloadButton';
import { downloadFile } from '@/lib/utils/actions';

describe('ResourceDownloadButton', () => {
    it('saves the received file', async () => {
        const user = userEvent.setup();
        const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
        vi.mocked(downloadFile).mockResolvedValue({
            ok: true,
            status: 200,
            data: { name: 'products.xlsx', type: 'application/xlsx', content: 'UERG' },
        });

        render(
            <ResourceDownloadButton url="company/product/product" params={{ format: 'excel' }}>
                Excel
            </ResourceDownloadButton>,
        );

        await user.click(screen.getByRole('button', { name: 'Excel' }));

        await waitFor(() => expect(click).toHaveBeenCalled());
        expect(downloadFile).toHaveBeenCalledWith('company/product/product', { format: 'excel' });

        const link = click.mock.contexts[0] as HTMLAnchorElement;

        expect(link.download).toBe('products.xlsx');
        expect(link.href).toBe('data:application/xlsx;base64,UERG');
    });

    it('shows the message when the file is sent later', async () => {
        const user = userEvent.setup();
        vi.mocked(downloadFile).mockResolvedValue({
            ok: true,
            status: 202,
            data: { message: 'Вы получите уведомление, как только файл будет готов' },
        });

        render(
            <ToastProvider>
                <ResourceDownloadButton url="company/product/product">Excel</ResourceDownloadButton>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Excel' }));

        expect(await screen.findByText('Вы получите уведомление, как только файл будет готов')).toBeInTheDocument();
    });

    it('shows the error of the request', async () => {
        const user = userEvent.setup();
        vi.mocked(downloadFile).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        render(
            <ToastProvider>
                <ResourceDownloadButton url="company/product/product" title="Скачать">
                    PDF
                </ResourceDownloadButton>
            </ToastProvider>,
        );

        await user.click(screen.getByTitle('Скачать'));

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
    });
});
