'use client';

import { useState, useTransition } from 'react';
import { useToast } from '@/components/providers/ToastProvider';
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
            const response = await request().catch(() => null);

            if (!response) {
                toast('Нет связи с сервером', 'error');
                return;
            }

            if (!response.ok) {
                showError(response.data);
                return;
            }

            setErrors({});
            onSuccess();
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
