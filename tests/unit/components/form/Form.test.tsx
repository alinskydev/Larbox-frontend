import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import Form from '@/components/form/Form';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';
import ToastProvider from '@/components/providers/ToastProvider';

describe('Form', () => {
    it('sends the data, shows the toast and redirects', async () => {
        const user = userEvent.setup();
        const action = vi.fn().mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <ToastProvider>
                <Form action={action} redirectUrl="/admin/company/company" record={{ name: 'Larbox' }}>
                    <TextInput name="name" />
                    <button>Save</button>
                </Form>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        expect(action.mock.calls[0]?.[0].get('name')).toBe('Larbox');
        expect(useRouter().replace).toHaveBeenCalledWith('/admin/company/company');
    });

    it('does not send the empty fields marked to skip', async () => {
        const user = userEvent.setup();
        const action = vi.fn().mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <Form action={action} redirectUrl="/">
                <PasswordInput name="password" />
                <button>Save</button>
            </Form>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => expect(action).toHaveBeenCalled());
        expect(action.mock.calls[0]?.[0].has('password')).toBe(false);
    });

    it('sends the filled field marked to skip', async () => {
        const user = userEvent.setup();
        const action = vi.fn().mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <Form action={action} redirectUrl="/">
                <PasswordInput name="password" />
                <button>Save</button>
            </Form>,
        );

        await user.type(screen.getByLabelText('password'), 'secret123');
        await user.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => expect(action).toHaveBeenCalled());
        expect(action.mock.calls[0]?.[0].get('password')).toBe('secret123');
    });

    it('sends the update time of the record', async () => {
        const user = userEvent.setup();
        const action = vi.fn().mockResolvedValue({ ok: true, status: 200, data: {} });

        render(
            <Form action={action} redirectUrl="/" record={{ updated_at: '2026-12-09 10:00:00' }}>
                <button>Save</button>
            </Form>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => expect(action).toHaveBeenCalled());
        expect(action.mock.calls[0]?.[0].get('updated_at')).toBe('2026-12-09 10:00:00');
    });

    it('shows the validation errors at their fields and the rest in the toast', async () => {
        const user = userEvent.setup();
        const action = vi.fn().mockResolvedValue({
            ok: false,
            status: 422,
            data: { message: 'Invalid', errors: { name: ['Name error'], hidden: ['Hidden error'] } },
        });

        render(
            <ToastProvider>
                <Form action={action} redirectUrl="/">
                    <TextInput name="name" />
                    <button>Save</button>
                </Form>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(await screen.findByText('Hidden error')).toBeInTheDocument();
        expect(screen.getAllByText('Name error')).toHaveLength(1);
        expect(useRouter().replace).not.toHaveBeenCalled();
    });

    it('does not send the files over the size limit', async () => {
        const user = userEvent.setup();
        const action = vi.fn();
        const bigFile = new File([new Uint8Array(4 * 1024 * 1024)], 'big.pdf');

        vi.spyOn(FormData.prototype, 'values').mockReturnValue([bigFile].values() as FormDataIterator<File>);

        render(
            <ToastProvider>
                <Form action={action} redirectUrl="/">
                    <button>Save</button>
                </Form>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(screen.getByText('Максимальный общий размер файлов: 3 МБ')).toBeInTheDocument();
        expect(action).not.toHaveBeenCalled();
    });
});
