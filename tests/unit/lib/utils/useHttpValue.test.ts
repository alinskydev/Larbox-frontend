import { act, renderHook, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import type { ApiResponse } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';
import { useHttpValue } from '@/lib/utils/useHttpValue';

describe('useHttpValue', () => {
    it('shows the new value at once and keeps it after the saving', async () => {
        let respond!: (response: ApiResponse) => void;
        vi.mocked(sendRequest).mockReturnValue(new Promise((resolve) => (respond = resolve)));

        const { result } = renderHook(() => useHttpValue('admin/company/company/1/status', 'active'), {
            wrapper: ToastProvider,
        });

        act(() => result.current.change('blocked'));

        expect(result.current.value).toBe('blocked');
        expect(result.current.isPending).toBe(true);
        expect(sendRequest).toHaveBeenCalledWith(
            'PATCH',
            'admin/company/company/1/status/blocked',
            expect.any(FormData),
            expect.any(String),
        );

        act(() => respond({ ok: true, status: 200, data: {} }));

        expect(await screen.findByText('Изменения сохранены')).toBeInTheDocument();
        await waitFor(() => expect(result.current.isPending).toBe(false));
        expect(result.current.value).toBe('blocked');
    });

    it('returns the old value when the saving fails', async () => {
        vi.mocked(sendRequest).mockResolvedValue({ ok: false, status: 403, data: { message: 'Forbidden' } });

        const { result } = renderHook(() => useHttpValue('admin/company/company/1/status', 'active'), {
            wrapper: ToastProvider,
        });

        act(() => result.current.change('blocked'));

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
        await waitFor(() => expect(result.current.isPending).toBe(false));
        expect(result.current.value).toBe('active');
    });
});
