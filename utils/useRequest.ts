'use client';

import { useRef, useState, useTransition } from 'react';
import { useToast } from '@/components/providers/ToastProvider';
import type { ApiError, ApiResponse } from '@/types/response';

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
        setErrors(error.errors);

        if (!error.errors) {
            toast(error.message, 'error');
            return;
        }

        for (const [field, messages] of Object.entries(error.errors)) {
            if (!document.getElementById(field)) toast(messages[0], 'error');
        }

        const fieldsSelector = Object.keys(error.errors)
            .map((field) => `#${CSS.escape(field)}`)
            .join(',');

        if (fieldsSelector) {
            document.querySelector(fieldsSelector)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    return { errors, isPending, send };
}
