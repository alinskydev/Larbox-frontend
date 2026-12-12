'use client';

import { useRef, useState, useTransition } from 'react';
import { useToast } from '@/components/providers/ToastProvider';
import type { ApiError, ApiResponse } from '@/lib/types/response';

interface RequestState {
    errors: ApiError['errors'];
    isPending: boolean;
    send: (request: (submissionId: string) => Promise<ApiResponse>, onSuccess: () => void) => void;
}

export function useRequest(): RequestState {
    const toast = useToast();
    const [errors, setErrors] = useState<ApiError['errors']>({});
    const [isPending, startTransition] = useTransition();
    const submissionId = useRef('');

    function send(request: (submissionId: string) => Promise<ApiResponse>, onSuccess: () => void): void {
        submissionId.current ||= crypto.getRandomValues(new Uint32Array(4)).join('-');

        startTransition(async () => {
            const response = await request(submissionId.current).catch(() => null);

            if (!response) {
                toast('Нет связи с сервером', 'error');
                return;
            }

            if (!response.ok) {
                showError(response.data);
                return;
            }

            submissionId.current = '';
            setErrors({});
            onSuccess();
        });
    }

    function showError(error: ApiError): void {
        const fieldErrors = Object.entries(error.errors ?? {});

        setErrors(error.errors);

        if (fieldErrors.length === 0) {
            toast(error.message, 'error');
            return;
        }

        for (const [field, messages] of fieldErrors) {
            if (!document.getElementById(field)) toast(messages[0], 'error');
        }

        const fieldsSelector = fieldErrors.map(([field]) => `#${CSS.escape(field)}`).join(',');

        const firstField = document.querySelector<HTMLElement>(fieldsSelector);

        firstField?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstField?.focus({ preventScroll: true });
    }

    return { errors, isPending, send };
}
