import { act, render, renderHook, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ToastProvider from '@/components/providers/ToastProvider';
import type { ApiError, ApiResponse } from '@/lib/types/response';
import { useRequest } from '@/lib/utils/useRequest';

describe('useRequest', () => {
    it('is pending until the response and then calls the success callback', async () => {
        let respond!: (response: ApiResponse) => void;
        const onSuccess = vi.fn();
        const { result } = renderHook(() => useRequest());

        act(() => result.current.send(() => new Promise((resolve) => (respond = resolve)), onSuccess));

        expect(result.current.isPending).toBe(true);

        act(() => respond({ ok: true, status: 200, data: {} }));

        await waitFor(() => expect(result.current.isPending).toBe(false));
        expect(onSuccess).toHaveBeenCalled();
    });

    it('repeats the submission ID after a failure and makes a new one after a success', async () => {
        const onSuccess = vi.fn();
        const request = vi
            .fn()
            .mockResolvedValueOnce({ ok: false, status: 500, data: { message: 'Server error' } })
            .mockResolvedValue({ ok: true, status: 200, data: {} });
        const { result } = renderHook(() => useRequest(), { wrapper: ToastProvider });

        act(() => result.current.send(request, onSuccess));
        await screen.findByText('Server error');

        act(() => result.current.send(request, onSuccess));
        await waitFor(() => expect(onSuccess).toHaveBeenCalled());

        act(() => result.current.send(request, onSuccess));
        await waitFor(() => expect(request).toHaveBeenCalledTimes(3));

        const [first, second, third] = request.mock.calls.map(([submissionId]) => submissionId);

        expect(second).toBe(first);
        expect(third).not.toBe(first);
    });

    it('resets the field errors after a success', async () => {
        const request = vi
            .fn()
            .mockResolvedValueOnce({
                ok: false,
                status: 422,
                data: { message: 'Invalid', errors: { name: ['Error'] } },
            })
            .mockResolvedValue({ ok: true, status: 200, data: {} });
        const { result } = renderHook(() => useRequest(), { wrapper: ToastProvider });

        act(() => result.current.send(request, vi.fn()));
        await waitFor(() => expect(result.current.errors).toEqual({ name: ['Error'] }));

        act(() => result.current.send(request, vi.fn()));
        await waitFor(() => expect(result.current.errors).toEqual({}));
    });

    it('shows the connection error when the request fails', async () => {
        const { result } = renderHook(() => useRequest(), { wrapper: ToastProvider });

        act(() => result.current.send(() => Promise.reject(new Error('Failed to fetch')), vi.fn()));

        expect(await screen.findByText('Нет связи с сервером')).toBeInTheDocument();
    });

    it('shows the message of the error without the fields', async () => {
        const onSuccess = vi.fn();
        const { result } = renderHook(() => useRequest(), { wrapper: ToastProvider });

        act(() =>
            result.current.send(async () => ({ ok: false, status: 403, data: { message: 'Forbidden' } }), onSuccess),
        );

        expect(await screen.findByText('Forbidden')).toBeInTheDocument();
        expect(onSuccess).not.toHaveBeenCalled();
    });

    it('shows the message of the error with the empty field errors', async () => {
        const { result } = renderHook(() => useRequest(), { wrapper: ToastProvider });

        act(() =>
            result.current.send(
                async () => ({ ok: false, status: 422, data: { message: 'Invalid', errors: {} } }),
                vi.fn(),
            ),
        );

        expect(await screen.findByText('Invalid')).toBeInTheDocument();
        expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
    });

    it('keeps the field errors, toasts the errors of the missing fields, scrolls to and focuses the first field', async () => {
        render(
            <>
                <input id="name" />
                <input id="email" />
            </>,
        );

        const errors: ApiError['errors'] = {
            email: ['Email error'],
            name: ['Name error'],
            company_id: ['Company error'],
        };
        const { result } = renderHook(() => useRequest(), { wrapper: ToastProvider });

        act(() =>
            result.current.send(
                async () => ({ ok: false, status: 422, data: { message: 'Invalid', errors } }),
                vi.fn(),
            ),
        );

        expect(await screen.findByText('Company error')).toBeInTheDocument();
        await waitFor(() => expect(result.current.errors).toEqual(errors));
        expect(screen.queryByText('Name error')).not.toBeInTheDocument();
        expect(vi.mocked(Element.prototype.scrollIntoView).mock.contexts).toEqual([document.getElementById('name')]);
        expect(document.getElementById('name')).toHaveFocus();
    });
});
