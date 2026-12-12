import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import AuthForm from '@/app/common/auth/_components/AuthForm';
import TextInput from '@/components/inputs/TextInput';
import LocaleProvider from '@/components/providers/LocaleProvider';
import ToastProvider from '@/components/providers/ToastProvider';
import { apiUrl } from '@/lib/config/app';
import { saveToken } from '@/lib/utils/actions';

function renderForm(successText?: string): void {
    render(
        <LocaleProvider locale="en" translations={{}} enums={{}}>
            <ToastProvider>
                <AuthForm url="common/auth/login" redirectUrl="/" successText={successText}>
                    <TextInput name="username" />
                    <button>Sign in</button>
                </AuthForm>
            </ToastProvider>
        </LocaleProvider>,
    );
}

describe('AuthForm', () => {
    it('sends the form to the API, saves the token and redirects', async () => {
        const user = userEvent.setup();
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ token: '1|token' }));

        renderForm();

        await user.type(screen.getByLabelText('username'), 'admin@local.host');
        await user.click(screen.getByRole('button', { name: 'Sign in' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/'));
        expect(saveToken).toHaveBeenCalledWith('1|token');

        expect(fetch).toHaveBeenCalledWith(
            `${apiUrl}/common/auth/login`,
            expect.objectContaining({
                method: 'POST',
                headers: expect.objectContaining({ Accept: 'application/json', 'Accept-Language': 'en' }),
            }),
        );
        expect((fetch.mock.calls[0]?.[1]?.body as FormData).get('username')).toBe('admin@local.host');
    });

    it('does not save a token when the response has none', async () => {
        const user = userEvent.setup();
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Code sent' }));

        renderForm();

        await user.click(screen.getByRole('button', { name: 'Sign in' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/'));
        expect(saveToken).not.toHaveBeenCalled();
        expect(document.querySelector('[aria-live]')).toBeEmptyDOMElement();
    });

    it('shows the success text', async () => {
        const user = userEvent.setup();
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Code sent' }));

        renderForm('Код отправлен');

        await user.click(screen.getByRole('button', { name: 'Sign in' }));

        expect(await screen.findByText('Код отправлен')).toBeInTheDocument();
    });

    it('shows the validation errors at their fields', async () => {
        const user = userEvent.setup();
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            Response.json({ message: 'Invalid', errors: { username: ['Username error'] } }, { status: 422 }),
        );

        renderForm();

        await user.click(screen.getByRole('button', { name: 'Sign in' }));

        expect(await screen.findByText('Username error')).toBeInTheDocument();
        expect(saveToken).not.toHaveBeenCalled();
        expect(useRouter().replace).not.toHaveBeenCalled();
    });
});
