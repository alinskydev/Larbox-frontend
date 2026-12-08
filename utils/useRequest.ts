'use client';

import { useState, useTransition } from 'react';
import { useToast } from '@/components/layout/ToastProvider';
import type { ApiError, ApiResponse } from '@/types/response';

interface RequestState {
    errors: ApiError['errors'];
    isPending: boolean;
    send: (request: () => Promise<ApiResponse>, onSuccess: () => void) => void;
}

export function useRequest(): RequestState {
    const toast = useToast();
    const [errors, setErrors] = useState<ApiError['errors']>({});
    const [isPending, startTransition] = useTransition();

    function send(request: () => Promise<ApiResponse>, onSuccess: () => void): void {
        startTransition(async () => {
            try {
                const { ok, data } = await request();

                if (ok) {
                    setErrors({});
                    onSuccess();
                } else {
                    showError(data);
                }
            } catch {
                toast('Нет связи с сервером', 'error');
            }
        });
    }

    function showError(error: ApiError): void {
        setErrors(error.errors);

        if (!error.errors) {
            toast(error.message, 'error');
            return;
        }

        for (const [field, messages] of Object.entries(error.errors)) {
            if (!document.getElementById(field)) toast(messages[0], 'error');
        }
    }

    return { errors, isPending, send };
}
