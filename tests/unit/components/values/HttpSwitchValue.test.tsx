import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import HttpSwitchValue from '@/components/values/HttpSwitchValue';
import type { ApiResponse } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';

describe('HttpSwitchValue', () => {
    it('saves the switched value', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <HttpSwitchValue value={0} url="admin/company/company/1/is-active" />
            </ToastProvider>,
        );

        await user.click(screen.getByRole('checkbox'));

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/company/company/1/is-active/1',
            expect.any(FormData),
            expect.any(String),
        );
        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('returns the old value when the saving fails', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        render(
            <ToastProvider>
                <HttpSwitchValue value={1} url="admin/company/company/1/is-active" />
            </ToastProvider>,
        );

        await user.click(screen.getByRole('checkbox'));

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('is disabled while saving and when asked', async () => {
        const user = userEvent.setup();
        let finish: (response: ApiResponse) => void = () => {};
        vi.mocked(sendRequest).mockReturnValue(
            new Promise((resolve) => {
                finish = resolve;
            }),
        );

        const { unmount } = render(<HttpSwitchValue value={0} url="admin/company/company/1/is-active" />);

        await user.click(screen.getByRole('checkbox'));

        await waitFor(() => expect(screen.getByRole('checkbox')).toBeDisabled());

        finish({ ok: true, status: 200, data: {} });

        await waitFor(() => expect(screen.getByRole('checkbox')).toBeEnabled());

        unmount();
        render(<HttpSwitchValue value={0} url="admin/company/company/1/is-active" isDisabled />);

        expect(screen.getByRole('checkbox')).toBeDisabled();
    });
});
