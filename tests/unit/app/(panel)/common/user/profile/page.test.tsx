import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import ProfileIndexPage from '@/app/(panel)/common/user/profile/page';
import { renderServer } from '@tests/unit/server';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';

describe('Common profile index page', () => {
    it('fills the form from the profile and saves it', async () => {
        vi.mocked(get).mockResolvedValue({
            username: 'admin@local.host',
            phone: '998010000001',
            profile: { first_name: 'Ali', last_name: 'Valiev', position: null },
            updated_at: '2026-12-09 10:00:00',
        });
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 200, data: { message: 'Success' } });

        await renderServer(<ProfileIndexPage />);

        expect(get).toHaveBeenCalledWith('common/user/profile');
        expect(screen.getByRole('heading', { name: 'Профиль' })).toBeInTheDocument();
        expect(screen.getByLabelText('username')).toHaveValue('admin@local.host');
        expect(screen.getByLabelText('username')).toBeDisabled();
        expect(screen.getByLabelText('phone')).toHaveValue('01 000 00 01');
        expect(screen.getByLabelText('profile.first_name')).toHaveValue('Ali');
        expect(screen.getByLabelText('password')).toHaveValue('');

        await userEvent.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/common/user/profile'));
        expect(sendRequest).toHaveBeenCalledWith(
            'PUT',
            'common/user/profile',
            expect.any(FormData),
            expect.any(String),
        );
        expect(vi.mocked(sendRequest).mock.calls[0]?.[2].get('updated_at')).toBe('2026-12-09 10:00:00');
        expect(useRouter().refresh).toHaveBeenCalled();
    });
});
