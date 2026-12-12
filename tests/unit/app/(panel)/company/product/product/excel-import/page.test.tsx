import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { redirect, useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ProductExcelImportPage from '@/app/(panel)/company/product/product/excel-import/page';
import ToastProvider from '@/components/providers/ToastProvider';
import UserProvider from '@/components/providers/UserProvider';
import { downloadFile, sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';
import { createUser } from '@tests/unit/user';

describe('Company product excel import page', () => {
    it('sends the file, tells that the import is started and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: { message: 'Success' } });

        await renderServer(
            <UserProvider user={createUser(['company.product.product.excel-import.process'])}>
                <ToastProvider>
                    <ProductExcelImportPage />
                </ToastProvider>
            </UserProvider>,
        );

        expect(screen.getByLabelText('file')).toHaveAttribute('accept', '.xlsx');
        expect(screen.queryByRole('button', { name: 'Скачать пример' })).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Импортировать' }));

        expect(await screen.findByText('Импорт запущен, по его завершении придёт уведомление')).toBeInTheDocument();
        expect(useRouter().replace).toHaveBeenCalledWith('/company/product/product');
        expect(sendRequest).toHaveBeenCalledWith(
            'POST',
            'company/product/product/excel-import/process',
            expect.any(FormData),
            expect.any(String),
        );
    });

    it('requests the example by the permission', async () => {
        const user = userEvent.setup();
        vi.mocked(downloadFile).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        await renderServer(
            <UserProvider
                user={createUser([
                    'company.product.product.excel-import.process',
                    'company.product.product.excel-import.example',
                ])}
            >
                <ProductExcelImportPage />
            </UserProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Скачать пример' }));

        await waitFor(() =>
            expect(downloadFile).toHaveBeenCalledWith('company/product/product/excel-import/example', {}),
        );
    });

    it('redirects the user without the permission to the forbidden page', async () => {
        await expect(renderServer(<ProductExcelImportPage />)).rejects.toThrow('NEXT_REDIRECT');

        expect(redirect).toHaveBeenCalledWith('/common/forbidden');
    });
});
