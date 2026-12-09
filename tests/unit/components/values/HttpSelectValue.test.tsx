import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import HttpSelectValue from '@/components/values/HttpSelectValue';
import { sendRequest } from '@/lib/utils/actions';

const options = { 'active': 'Активна', 'blocked': 'Заблокирована' };

describe('HttpSelectValue', () => {
    it('saves the chosen value', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <HttpSelectValue value="active" url="admin/company/company/1/status" options={options} />
            </ToastProvider>,
        );

        await userEvent.selectOptions(screen.getByRole('combobox'), 'blocked');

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
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        render(
            <ToastProvider>
                <HttpSelectValue value="active" url="admin/company/company/1/status" options={options} />
            </ToastProvider>,
        );

        await userEvent.selectOptions(screen.getByRole('combobox'), 'blocked');

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
        expect(screen.getByRole('combobox')).toHaveValue('active');
    });

    it('offers the empty option only without a value', () => {
        render(<HttpSelectValue value={null} url="admin/company/company/1/status" options={options} />);

        expect(screen.getByRole('combobox')).toHaveValue('');
        expect(screen.getByRole('option', { name: 'Не выбрано' })).toBeInTheDocument();
    });
});
