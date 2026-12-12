import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ProfileForm from '@/app/(panel)/common/user/profile/_components/ProfileForm';
import ToastProvider from '@/components/providers/ToastProvider';
import { saveToken, sendRequest } from '@/lib/utils/actions';

describe('ProfileForm', () => {
    it('saves the profile and reloads the layouts', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: { message: 'Success' } });

        render(
            <ProfileForm url="common/user/profile" record={{ updated_at: '2026-12-09 10:00:00' }}>
                <button>Save</button>
            </ProfileForm>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/common/user/profile'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'common/user/profile',
            expect.any(FormData),
            expect.any(String),
        );
        expect((vi.mocked(sendRequest).mock.calls[0]?.[2] as FormData).get('updated_at')).toBe('2026-12-09 10:00:00');
        expect(useRouter().refresh).toHaveBeenCalled();
        expect(saveToken).not.toHaveBeenCalled();
    });

    it('saves the new token after the password is changed', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: { token: 'Bearer 3|token' } });

        render(
            <ProfileForm url="common/user/profile" record={{}}>
                <button>Save</button>
            </ProfileForm>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        await waitFor(() => expect(useRouter().refresh).toHaveBeenCalled());
        expect(saveToken).toHaveBeenCalledWith('Bearer 3|token');
    });

    it('shows the error without reloading', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 409, data: { message: 'Запись устарела' } });

        render(
            <ToastProvider>
                <ProfileForm url="common/user/profile" record={{}}>
                    <button>Save</button>
                </ProfileForm>
            </ToastProvider>,
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(await screen.findByText('Запись устарела')).toBeInTheDocument();
        expect(useRouter().refresh).not.toHaveBeenCalled();
        expect(useRouter().replace).not.toHaveBeenCalled();
    });
});
