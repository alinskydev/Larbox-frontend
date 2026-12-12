import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import HttpSelectValue from '@/components/values/HttpSelectValue';
import type { ApiResponse } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';

const options = { active: 'Активна', blocked: 'Заблокирована' };

describe('HttpSelectValue', () => {
    it('saves the chosen value', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <HttpSelectValue value="active" url="admin/company/company/1/status" options={options} />
            </ToastProvider>,
        );

        await user.selectOptions(screen.getByRole('combobox'), 'blocked');

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/company/company/1/status/blocked',
            expect.any(FormData),
            expect.any(String),
        );
        expect(screen.getByRole('combobox')).toHaveValue('blocked');
    });

    it('returns the old value when the saving fails', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        render(
            <ToastProvider>
                <HttpSelectValue value="active" url="admin/company/company/1/status" options={options} />
            </ToastProvider>,
        );

        await user.selectOptions(screen.getByRole('combobox'), 'blocked');

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
        expect(screen.getByRole('combobox')).toHaveValue('active');
    });

    it('is disabled while saving and when asked', async () => {
        const user = userEvent.setup();
        let finish: (response: ApiResponse) => void = () => {};
        vi.mocked(sendRequest).mockReturnValue(
            new Promise((resolve) => {
                finish = resolve;
            }),
        );

        const { unmount } = render(
            <HttpSelectValue value="active" url="admin/company/company/1/status" options={options} />,
        );

        await user.selectOptions(screen.getByRole('combobox'), 'blocked');

        await waitFor(() => expect(screen.getByRole('combobox')).toBeDisabled());

        finish({ ok: true, status: 200, data: {} });

        await waitFor(() => expect(screen.getByRole('combobox')).toBeEnabled());

        unmount();
        render(<HttpSelectValue value="active" url="admin/company/company/1/status" options={options} isDisabled />);

        expect(screen.getByRole('combobox')).toBeDisabled();
    });

    it('offers the empty option only without a value', () => {
        const { unmount } = render(
            <HttpSelectValue value={null} url="admin/company/company/1/status" options={options} />,
        );

        expect(screen.getByRole('combobox')).toHaveValue('');
        expect(screen.getByRole('option', { name: 'Не выбрано' })).toBeInTheDocument();

        unmount();
        render(<HttpSelectValue value="active" url="admin/company/company/1/status" options={options} />);

        expect(screen.queryByRole('option', { name: 'Не выбрано' })).not.toBeInTheDocument();
    });
});
