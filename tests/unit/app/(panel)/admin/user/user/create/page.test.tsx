import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import UserCreatePage from '@/app/(panel)/admin/user/user/create/page';
import { sendRequest } from '@/lib/utils/actions';
import { renderServer } from '@tests/unit/server';

vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));

describe('Admin user create page', () => {
    it('creates the admin and returns to the list', async () => {
        const user = userEvent.setup();
        vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} });

        await renderServer(<UserCreatePage />);

        expect(screen.getByRole('heading', { name: 'Новый пользователь' })).toBeInTheDocument();
        expect(screen.getByLabelText('responsible_companies')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Сохранить' }));

        await waitFor(() => expect(useRouter().replace).toHaveBeenCalledWith('/admin/user/user'));
        expect(sendRequest).toHaveBeenCalledWith('POST', 'admin/user/user', expect.any(FormData), expect.any(String));
    });
});
